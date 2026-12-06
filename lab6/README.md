# Lab 6 — Campus Events With Accounts

Exercises 0–6: Express sessions, bcrypt passwords, event ownership and admin access.
The separate `lab6-challenge` folder contains the JWT final challenge.

## Run

Use Node.js 22.12 or newer. Start each version separately; both use the same ports.
Open two terminals in `lab6`.

Terminal 1:

```bash
cd server
npm install
npm run setup
npm run dev
```

Terminal 2:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. Keep both terminals running.
`npm run setup` creates a random `SESSION_SECRET` in `.env` only if that file does not exist.
The secret is not included in this project or in Git.

## Try the app

- Logged out: see the public event list and register or log in.
- Student: add events and delete only your own events.
- Admin: delete any event and see every account with its event count.
- Log out: the server destroys the session and clears its cookie.
- After a server restart: adding or deleting with an old session returns to the login form.

The lab's demo admin is `admin@events.dev` with password `admin-pass-123`.
All users, events and sessions are stored in memory and reset when Express restarts.
This is the lab's local development setup; cookies use `secure: false` on HTTP.

## Files

- `ANSWERS.md`: answers to Questions 1–11.
- `server/playground/hash.js`: bcrypt demonstration; run `node playground/hash.js` from `server`.
- `server/requests/`: the eight JSON request bodies from the lab.
- `client/src/api.js`: shared request helper and server error messages.
- `AuthForm`, `EventForm`, `AdminPanel`: login, event creation and the admin table.

## API checks

Run the lab's curl commands from `server`. In PowerShell use `curl.exe`.
Use `-c jar -b jar` to save and resend the session cookie.
Keep `.env`, `node_modules`, `jar` and `admin` out of Git.

The Vite proxy forwards `/api` to port 3000. The CORS setting also supports
the direct request exercise from `http://localhost:5173` with `credentials: "include"`.

Run `npm run build` from `client` to check the production build.
