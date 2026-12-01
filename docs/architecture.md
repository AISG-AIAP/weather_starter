# Architecture & request flow

- `scripts/dev.mjs` runs Portless. Portless picks a random `PORT` and proxies the stable `.localhost` URL to `backend/src/server.ts`.
- `createApp()` in `server.ts` mounts `/health`, `/api/logs` and `/api/*`. It then serves the frontend through Vite middleware in dev, or from `frontend/dist` in production.
- The frontend always calls relative `/api/...` paths. Don't add a Vite proxy, CORS or a separate frontend port.

## Snapshot pattern

Each location stores only its **latest** weather snapshot.

- `GET /api/locations` reads from SQLite only and never calls the external API.
- data.gov.sg is called only on create (refresh runs immediately) and on `POST /api/locations/:id/refresh`.
- Keep this pattern. Don't add calls to the external API on read paths.
