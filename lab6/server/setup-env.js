import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

if (existsSync(".env")) {
  console.log(".env already exists. It was kept unchanged.");
} else {
  writeFileSync(".env", `SESSION_SECRET=${randomBytes(32).toString("hex")}\n`);
  console.log("Created .env. Keep this file out of Git.");
}
