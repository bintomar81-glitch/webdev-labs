# Final Challenge — JWT and Refresh Tokens
- Run separately from Lab 6: in `server`, run `npm install`, `npm run setup`, `npm run dev`; in a second terminal, run `cd client`, `npm install`, `npm run dev` from this folder.
- Open http://localhost:5173; the demo admin is `admin@events.dev` / `admin-pass-123`.
- Login returns a signed HS256 JWT containing `sub` and `role`, valid for 15 minutes by default; `JWT_SECRET` stays in ignored `.env`.
- A random refresh token stays in a seven-day HttpOnly cookie with path `/api/auth`; a server Map stores its user and expiry time.
- Refresh deletes the old token and issues a new cookie and JWT, so reusing an old refresh token returns `401`.
- React stores its JWT only in memory; `api()` adds the Bearer header and shares one refresh between concurrent requests, then retries each request at most once.
- Startup calls refresh, then `/me`; logout removes the current refresh token, clears its cookie and clears the in-memory JWT. Already issued JWTs remain valid until expiry.
- Expiry was tested with `JWT_EXPIRES_IN=20s`: after login and a 30-second wait, adding an event succeeded through automatic refresh; concurrent expired requests also shared one refresh. The delivered default remains `15m`.
- Logout was tested by reloading after logout and retrying refresh: the login form stayed and refresh returned `401`. Users, events and refresh tokens reset on a server restart.
