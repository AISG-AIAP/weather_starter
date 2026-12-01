# Frontend conventions

## State and API

- All location state lives in the `StoreProvider` context (`frontend/src/state/store.tsx`, accessed with `useStore()`). Components shouldn't call `fetch` or the data functions in `api.ts` directly; add an action to the store instead. Importing `logInteraction` directly is fine.
- New endpoints go in `frontend/src/api.ts` using the shared `request()` helper.

## Interaction logging

- Log meaningful user actions with `logInteraction(event, metadata)` from `api.ts`.
- Event names must match `/^[a-z][a-z0-9_.:-]{1,63}$/` (e.g. `location_created`, `theme_changed`). The backend returns 422 for anything else.

## Themes (`frontend/src/theme/`)

Adding a theme takes two steps:

1. Add an entry to `THEMES` in `themes.ts`, including its swatch and OneMap basemap style.
2. Add a matching `[data-theme='<id>'] { … }` CSS-variable block in `src/index.css`.

Optional fields: `daytimeMap` (a different basemap from 07:00 to 19:00 Singapore time) and `reactiveSky`. With `reactiveSky`, `SkyProvider` sets `<html data-sky>` to the selected location's mood, and `SkyBackdrop` cross-fades the `--sky-<mood>` gradients.

`ThemeProvider` sets `<html data-theme>` and saves the choice to localStorage. Style with the theme's CSS variables, not hard-coded colours.

## Map (`frontend/src/components/map/`)

- Leaflet/react-leaflet with OneMap tiles, which cover Singapore only.
- Pins show saved locations only. Users add locations **through the add-location form, never by clicking the map**.
