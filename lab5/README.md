# Lab 5 — Campus Events

An Express API connected to a React app with a Vite proxy.
This project implements the required exercises 0–5.

## Run the project

Install Node.js 22.12 or newer. Open two terminals in the `lab5` folder.

Terminal 1 — backend:

```bash
cd server
npm install
npm run dev
```

Terminal 2 — frontend:

```bash
cd client
npm install
npm run dev
```

Keep both terminals running. Open http://localhost:5173.
The API runs at http://localhost:3000/api/events.

## Features

- List the three initial campus events.
- Add an event using a controlled form.
- Show the server's validation messages under the matching inputs.
- Let the server assign IDs and trim titles and places.
- Delete an event after the server confirms success.
- Show loading, error and empty states.

## API

| Method | Endpoint | Response |
|---|---|---|
| GET | `/api/events` | `200` and the events array |
| POST | `/api/events` | `201` and the new event, or `422` with validation details |
| DELETE | `/api/events/:id` | `204` with no body, or `404` if the ID is unknown |

POST expects JSON with `title`, `date` and `place`.
The date format is checked as `YYYY-MM-DD`, as specified in the lab.
Titles and places must be non-empty strings after trimming.

The server stores the data in memory. Reloading the browser keeps changes;
restarting the backend restores the three initial events.

## Quick manual checks

1. Open the app: the three events should appear.
2. Submit the empty form: three validation messages should appear.
3. Add Movie Night, 2026-12-12, Amphi A: it should appear and the inputs should clear.
4. Reload: Movie Night should still be there.
5. Delete Movie Night and reload: it should stay deleted.
6. Stop Express and reload: an error should appear. Restart Express and reload to recover.

## Client build

From `client/`, run `npm run build`.
For this lab, run the app using both development servers above; the API proxy is configured for Vite development.

## Submit

Copy this `lab5` folder into your `webdev-labs` repository, then run these
commands from the repository root:

```bash
git add lab5
git commit -m "Complete Lab 5 Campus Events"
git push
```

The `.gitignore` files exclude dependencies and generated build files.
