# Task Management — Swagger Docs

This project now includes OpenAPI (Swagger) documentation generated from JSDoc comments in the route files.

Where to find docs

- Swagger UI: http://localhost:3000/api-docs
- Raw JSON: http://localhost:3000/api-docs.json

Setup

1. Install new dependencies:

```powershell
npm install
```

2. Run the app (dev):

```powershell
npm run dev
```

Notes

- The swagger spec is generated from JSDoc comments in `src/modules/**/*.routes.js`.
- Config is in `src/common/config/swagger.config.js`.
- If your server runs on a port other than 3000, update the `servers` entry in `swagger.config.js` or open the UI at `http://localhost:<PORT>/api-docs`.

Client (Message SPA)

- The message client is served statically at: http://localhost:3000/messages-client
- Authentication: the server now sets httpOnly cookies for access and refresh tokens when you login via `/api/auth/login`. The client uses those cookies automatically (no token is stored in localStorage).

  - For manual testing in Swagger you can still use the returned token (response includes `data.token.accessToken`) and paste it into the Authorize dialog as a `Bearer <token>` to call protected endpoints.
  - To test via the SPA (recommended): register a user with `POST /api/auth/register` (Swagger or direct request), then login via the SPA (Login button) — the server will set cookies and the SPA will detect authentication via `GET /api/auth/me`.

Testing tips

- Start the server after installing deps:

```powershell
npm install
npm run dev
```

- Open Swagger UI to call endpoints directly and to create a user (Register) before logging in via the client: http://localhost:3000/api-docs
- Open the message client: http://localhost:3000/messages-client — use the Login button to sign in; the SPA uses httpOnly cookies for auth.

Important

- The server attempts to connect to MongoDB on startup. If your `MONGODB_URL` is not set or MongoDB is not reachable the server will throw and exit. For quick local testing you can:
  1.  provide a valid `MONGODB_URL` in `.env`, or
  2.  temporarily comment out the DB connection block in `src/server.js` (not recommended for production).

If you want, I can create a small postman collection or example curl commands for testing key flows (register, login, create message, list messages).
