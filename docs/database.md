# Database & migrations

- SQLite through Node's built-in `node:sqlite` (`DatabaseSync`), wrapped with `drizzle-orm/sqlite-proxy` in `backend/src/db.ts`. Don't add `better-sqlite3` or another driver.
- The DB path is `DATABASE_PATH`, or `backend/weather.db` relative to the current directory.
- `db.ts` opens the DB and applies migrations from `backend/drizzle/` **when it is imported** (top-level await). Anything that changes `DATABASE_PATH` must do so before importing `db.ts` or `server.ts`.

## Schema changes

1. Edit `backend/src/schema.ts`.
2. Run `npm run db:generate` and commit the new SQL and meta files in `backend/drizzle/`. Never hand-edit existing migrations.
3. Restart the dev server. Migrations apply on startup, so `db:migrate` is optional.

## Conventions

- The API uses snake_case and Drizzle columns use camelCase. `weatherToColumns` and `rowToRecord` in `db.ts` convert between them.
- `locations` has a unique index on (latitude, longitude). A duplicate insert throws an error whose `name` is `DuplicateLocationError`, which the route returns as HTTP 409.
- Array fields such as forecast periods are stored as JSON text columns (`{ mode: 'json' }`).
