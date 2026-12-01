# Testing patterns

- Vitest only picks up `backend/src/**/*.test.ts`. There are no frontend tests.
- Test files run one at a time (`fileParallelism: false`, forks pool) because `db.ts` holds module-level DB state.

## API tests (`routes/*.test.ts`)

Follow `routes/locations.test.ts`:

1. In `beforeAll`, set `process.env.DATABASE_PATH` to a temp dir from `mkdtemp`.
2. **Then** load the server with `await import('../server.js')`. A static import would open the real DB first.
3. Call `createApp({ serveFrontend: false, enableRequestLogging: false, weatherClient: stub })`. Never hit data.gov.sg in tests.
4. Make requests with `supertest`. In `afterAll`, call `closeDatabase()` and delete the temp dir.

## Weather client tests (`weather.test.ts`)

Stub `fetch` with `vi.stubGlobal('fetch', vi.fn(...))` and serve fixture payloads keyed by endpoint name.
