# AGENTS.md

Singapore weather dashboard: Express + SQLite/Drizzle backend and React/Vite/Tailwind frontend, served as **one Node process**, with weather data from data.gov.sg.

## Commands

```bash
npm run dev                          # Portless → http://weather-starter.localhost:1355 (no separate frontend server)
npm test                             # Vitest, backend tests only
npx tsc -p frontend/tsconfig.json    # frontend typecheck (not covered by npm test)
npm run db:generate                  # required after any change to backend/src/schema.ts
npm run reset                        # delete local backend/weather.db
```

There is no `lint` script.

## Read before working on…

- [Architecture & request flow](docs/architecture.md): how dev/prod serving works, and the snapshot pattern
- [Database & migrations](docs/database.md): `node:sqlite` + Drizzle proxy, schema changes
- [Weather data & adding fields](docs/weather-data.md): the data.gov.sg client, and the checklist for adding a weather field
- [Frontend conventions](docs/frontend.md): store, API calls, interaction logging, themes, map
- [Theme catalogue & design decisions](THEMES.md): the proposed themes, which are built, and the rules every theme follows
- [Testing patterns](docs/testing.md): how API and weather-client tests are set up

Product requirements for each exercise are in the README's "Feature Tasks" section.
