/**
 * Theme registry. To add a theme:
 *   1. Add an entry here (id, label, swatch, basemap).
 *   2. Add a matching `[data-theme='<id>'] { … }` block of CSS variables in src/index.css.
 */

export interface MapStyle {
  tileUrl: string;
  attribution: string;
}

export interface Theme {
  id: string;
  label: string;
  description: string;
  /** Colours for the swatch shown in the theme selector. */
  swatch: [string, string, string];
  /** Basemap used at night, or all the time when `daytimeMap` is unset. */
  map: MapStyle;
  /** Optional basemap for Singapore daytime (07:00–19:00). */
  daytimeMap?: MapStyle;
  /** Background, accents and card tint follow the selected location's weather (see SkyProvider). */
  reactiveSky?: boolean;
}

const ONEMAP_ATTRIBUTION =
  '<img src="https://www.onemap.gov.sg/web-assets/images/logo/om_logo.png" alt="" class="onemap-logo" />' +
  '<a href="https://www.onemap.gov.sg/" target="_blank" rel="noopener noreferrer">OneMap</a>' +
  ' &copy; contributors &#124; ' +
  '<a href="https://www.sla.gov.sg/" target="_blank" rel="noopener noreferrer">Singapore Land Authority</a>';

/** OneMap (Singapore Land Authority) basemaps: free, no API key, Singapore coverage only. */
export function oneMapStyle(style: 'Default' | 'Night' | 'Grey' | 'Original'): MapStyle {
  return {
    tileUrl: `https://www.onemap.gov.sg/maps/tiles/${style}/{z}/{x}/{y}.png`,
    attribution: ONEMAP_ATTRIBUTION,
  };
}

export const THEMES: Theme[] = [
  {
    id: 'apple',
    label: 'Apple',
    description: 'Frosted glass panels on a slate-blue sky.',
    swatch: ['#6f8aa8', '#3c5066', '#ffffff'],
    map: oneMapStyle('Night'),
  },
  {
    id: 'monsoon',
    label: 'Monsoon Night',
    description: 'Ink navy to teal, cyan accents, near-opaque panels.',
    swatch: ['#0b1622', '#0f3a46', '#5ee1f0'],
    map: oneMapStyle('Night'),
  },
  {
    id: 'sky',
    label: 'Reactive Sky',
    description: 'Sky changes with the weather and time of day.',
    swatch: ['#4a90d9', '#2b2f78', '#ffd36b'],
    map: oneMapStyle('Night'),
    daytimeMap: oneMapStyle('Default'),
    reactiveSky: true,
  },
  {
    id: 'mission',
    label: 'Mission Control',
    description: 'Monospaced ops console: hairlines, live values in green.',
    swatch: ['#07090b', '#141a1f', '#39ff88'],
    map: oneMapStyle('Night'),
  },
];

export const DEFAULT_THEME_ID = 'apple';

/** localStorage key; index.html reads the same key to apply the theme before first paint. */
export const THEME_STORAGE_KEY = 'weather-starter:theme';

export function findTheme(id: string | null | undefined): Theme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES.find((t) => t.id === DEFAULT_THEME_ID)!;
}
