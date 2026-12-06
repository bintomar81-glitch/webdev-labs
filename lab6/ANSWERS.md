# Lab 6 — Answers

## 1. Where does bcrypt.compare find the salt?

The salt is included in the stored bcrypt hash, together with the algorithm
version, cost and hash result. `compare` reads these values and checks the supplied
password using the same salt and cost. The two hashes differ because each call
generates a new random salt. The comparisons print `true`, then `false` because
passwords are case-sensitive.

## 2. What happens without await?

`bcrypt.compare` returns a Promise. Without `await`, the condition tests that
Promise object instead of its eventual boolean result. Every Promise object is
truthy, even one that will resolve to `false`. With a condition such as
`!bcrypt.compare(...)`, the password rejection is skipped and a known user can
get `200` with the wrong password. `await` is required to test the boolean.

## 3. Why use the same login error?

Both cases return `401 INVALID_CREDENTIALS` and `Invalid email or password.`
Different responses would let someone discover which email addresses have
accounts. A generic answer avoids revealing that information through the response
body. It does not, by itself, eliminate timing differences.

## 4. What are the cookie attributes?

The login response sets `connect.sid` with `Path=/`, `Expires`, `HttpOnly` and
`SameSite=Lax`. There is no `Secure` attribute in this HTTP development setup.
The configured one-hour `maxAge` is represented by the expiry date.

`HttpOnly` prevents JavaScript, including injected scripts, from reading the
cookie through `document.cookie`. It reduces cookie theft through XSS but does
not prevent every effect of XSS. `SameSite=Lax` restricts cookies on cross-site
requests, reducing CSRF risk, especially for cross-site form POST requests.
It is not a complete replacement for all CSRF protections.

## 5. What happens after a server restart?

`/me` returns `401`, even if curl still sends the old cookie. The server's default
session store was in memory and has been lost. The users array also resets.
A real application needs persistent user data and a shared persistent session
store, such as a database or Redis, together with a stable, protected session
secret. Keeping only the browser cookie is not enough.

## 6. Why does the fake ownerId fail?

The route uses `ownerId: req.user.id`. `requireAuth` gets that user from the
server-side session. The supplied `req.body.ownerId` is never used. Fatou's event
therefore belongs to Fatou, even when she sends `ownerId: "u1"`. Trusting the
body would allow users to impersonate event owners.

## 7. What is the middleware order?

Use `requireAuth` first, then `requireRole("admin")`. Authentication checks the
session and sets `req.user`. The role middleware then reads `req.user.role`.
If swapped, `req.user` has not been set, so the shown implementation can throw
instead of returning the correct `401` for an anonymous request.

## 8. Why is requireRole alone insufficient for DELETE?

The deletion rule allows either the owner or an admin. A role check alone cannot
tell which student owns a particular event. Requiring the admin role would
wrongly block students from deleting their own events; allowing all students
would wrongly allow deletion of other students' events. The route must check
`event.ownerId === req.user.id || req.user.role === "admin"`.

## 9. Why is a wildcard origin incompatible with credentials?

Browsers do not allow credentialed CORS responses with
`Access-Control-Allow-Origin: *`. A credentialed response must name the exact
allowed origin. Otherwise any website could potentially read sensitive responses
made with a user's cookies. Use the exact origin and
`Access-Control-Allow-Credentials: true`.

## 10. Why did the proxy need none of those CORS settings?

React sends requests to `/api/...` on its own origin, `http://localhost:5173`.
Same-origin fetch sends cookies by default. Vite forwards the request and cookie
to Express, and forwards the response and `Set-Cookie` back. The browser sees no
cross-origin request, so no CORS permission or `credentials: "include"` is needed
in those React calls. Cookies belong to a host and path, not to a port; the
different ports are what make the direct requests cross-origin.

## 11. What happens when Fatou bypasses the UI?

Deleting the admin's `e1` returns `403`; listing `/api/admin/users` also returns
`403`. Hiding buttons and tables only changes the interface. Someone can send
the same requests from the console, curl or another client. Only the server's
ownership check and role middleware enforce the rules. Without them, hiding
the controls would protect nothing.
