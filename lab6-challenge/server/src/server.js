import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { randomBytes } from "node:crypto";
import cors from "cors";

if (!process.env.JWT_SECRET) {
  throw new Error("Missing JWT_SECRET. Run npm run setup first.");
}

const app = express();
const PORT = 3000;

// These arrays reset when the server restarts.
const users = [
  { id: "u1", email: "admin@events.dev", role: "admin",
    passwordHash: await bcrypt.hash("admin-pass-123", 12) }
];
let nextUserId = 2;

const events = [
  { id: "e1", title: "Hackathon Kick-off", date: "2026-12-04", place: "Main Hall", ownerId: "u1" },
  { id: "e2", title: "Football: CS vs EE", date: "2026-12-06", place: "Sports Field", ownerId: "u1" },
  { id: "e3", title: "Career Talk: Working Remotely", date: "2026-12-10", place: "Room B12", ownerId: "u1" }
];
let nextId = 4;

// Refresh tokens and their expiry times stay on the server.
const refreshTokens = new Map();
const refreshCookie = {
  httpOnly: true, sameSite: "lax", secure: false, path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
};

function createAccessToken(user) {
  return jwt.sign({ role: user.role }, process.env.JWT_SECRET, {
    subject: user.id,
    algorithm: "HS256",
    expiresIn: process.env.JWT_EXPIRES_IN || "15m"
  });
}

function setRefreshToken(res, user) {
  const token = randomBytes(32).toString("hex");
  refreshTokens.set(token, { userId: user.id, expiresAt: Date.now() + refreshCookie.maxAge });
  res.cookie("refreshToken", token, refreshCookie);
}

function sendError(res, status, code, message, details) {
  const error = { code, message };
  if (details) error.details = details;
  return res.status(status).json({ error });
}

function publicUser(user) {
  return { id: user.id, email: user.email, role: user.role };
}

// The proxy is used by React. CORS also allows Exercise 5's direct requests.
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

function validateEvent(body) {
  const errors = {};
  if (typeof body.title !== "string" || body.title.trim() === "") {
    errors.title = "A title is required.";
  }
  if (typeof body.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(body.date)) {
    errors.date = "The date must look like 2026-12-31.";
  }
  if (typeof body.place !== "string" || body.place.trim() === "") {
    errors.place = "A place is required.";
  }
  return errors;
}

function requireAuth(req, res, next) {
  const header = req.get("Authorization") ?? "";
  if (!header.startsWith("Bearer ")) {
    return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  }
  try {
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET, { algorithms: ["HS256"] });
    const user = users.find((user) => user.id === payload.sub);
    if (!user) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
    req.user = user;
    next();
  } catch {
    return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return sendError(res, 403, "FORBIDDEN", "You are not allowed to do this.");
    }
    next();
  };
}

app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || !email.includes("@")
      || typeof password !== "string" || password.length < 8) {
    return sendError(res, 422, "VALIDATION_ERROR",
      "A valid email and a password of 8+ characters are required.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  // Check after hashing so concurrent registrations cannot duplicate an email.
  if (users.some((user) => user.email === email)) {
    return sendError(res, 409, "EMAIL_TAKEN", "This email is already registered.");
  }
  const user = { id: `u${nextUserId++}`, email, passwordHash, role: "student" };
  users.push(user);
  return res.status(201).json(publicUser(user));
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = users.find((user) => user.email === email);
  if (!user || typeof password !== "string"
      || !(await bcrypt.compare(password, user.passwordHash))) {
    return sendError(res, 401, "INVALID_CREDENTIALS", "Invalid email or password.");
  }

  // Replace this browser's previous refresh token when logging in again.
  refreshTokens.delete(req.cookies.refreshToken);
  setRefreshToken(res, user);
  res.json({ token: createAccessToken(user) });
});

app.post("/api/auth/refresh", (req, res) => {
  const oldToken = req.cookies.refreshToken;
  const saved = refreshTokens.get(oldToken);
  if (!saved || saved.expiresAt <= Date.now()) {
    refreshTokens.delete(oldToken);
    return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  }
  const user = users.find((user) => user.id === saved.userId);
  if (!user) return sendError(res, 401, "UNAUTHENTICATED", "Please log in.");
  refreshTokens.delete(oldToken);
  setRefreshToken(res, user);
  res.json({ token: createAccessToken(user) });
});

app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json(publicUser(req.user));
});

app.post("/api/auth/logout", (req, res) => {
  refreshTokens.delete(req.cookies.refreshToken);
  res.clearCookie("refreshToken", {
    path: "/api/auth", httpOnly: true, sameSite: "lax", secure: false
  });
  res.status(204).end();
});

app.get("/api/events", (req, res) => {
  res.json(events);
});

app.post("/api/events", requireAuth, (req, res) => {
  const body = req.body ?? {};
  const errors = validateEvent(body);
  if (Object.keys(errors).length > 0) {
    return sendError(res, 422, "VALIDATION_ERROR", "Please correct the event.", errors);
  }
  const event = {
    id: `e${nextId++}`,
    title: body.title.trim(),
    date: body.date,
    place: body.place.trim(),
    ownerId: req.user.id
  };
  events.push(event);
  return res.status(201).json(event);
});

app.delete("/api/events/:id", requireAuth, (req, res) => {
  const index = events.findIndex((event) => event.id === req.params.id);
  if (index === -1) {
    return sendError(res, 404, "NOT_FOUND", `No event with id "${req.params.id}".`);
  }
  if (events[index].ownerId !== req.user.id && req.user.role !== "admin") {
    return sendError(res, 403, "FORBIDDEN", "You are not allowed to do this.");
  }
  events.splice(index, 1);
  return res.status(204).end();
});

app.get("/api/admin/users", requireAuth, requireRole("admin"), (req, res) => {
  res.json(users.map((user) => ({
    ...publicUser(user),
    eventCount: events.filter((event) => event.ownerId === user.id).length
  })));
});

// Keep unexpected errors in the same JSON shape as other API errors.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.type === "entity.parse.failed" ? 400 : 500;
  return sendError(res, status, "REQUEST_ERROR",
    status === 400 ? "Invalid JSON body." : "Something went wrong on the server.");
});

app.listen(PORT, () => console.log(`Events API on http://localhost:${PORT}`));
