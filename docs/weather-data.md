# Weather data & adding fields

## SingaporeWeatherClient (`backend/src/weather.ts`)

- `getCurrentWeather(lat, lon)` fetches every source in parallel with `Promise.all`.
- **Each source fails on its own.** Wrap a new source in `.catch((e) => this.logSourceFailure('<name>', e))` so a failing endpoint leaves its fields `null` instead of failing the whole refresh.
- Station readings use the nearest station to the coordinates. PSI, PM2.5 and the 24-hour forecast use the nearest region. UV and the 4-day forecast are island-wide.
- Reuse the client's response cache and 429-retry path for new endpoints instead of calling `fetch` directly.
- Routes depend on the `WeatherClient` interface in `routes/locations.ts`, not on the concrete class, so tests can inject a stub.

## Checklist: adding a weather field

These must all change together:

1. `WeatherSnapshot` in **both** `backend/src/schema.ts` and `backend/src/weather.ts`, which are separate declarations.
2. The column in `schema.ts`, then `npm run db:generate` (see [database.md](database.md)).
3. `defaultWeather`, `weatherToColumns` and `rowToRecord` in `backend/src/db.ts`.
4. The parsing logic in `weather.ts` and its tests in `weather.test.ts`.
5. The `weather` fixture in `backend/src/routes/locations.test.ts`.
6. `frontend/src/types.ts`, plus whatever component displays the field.
