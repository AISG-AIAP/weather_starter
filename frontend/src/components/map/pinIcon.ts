import L from 'leaflet';
import { formatTemperature } from '../format';
import type { Location } from '../../types';

export type MapVariant = 'card' | 'fullscreen';

interface PinOptions {
  selected: boolean;
  variant: MapVariant;
}

// Same stroke style as components/icons.tsx, as strings because divIcon takes HTML.
const SVG_ATTRS =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
const SUN_SVG = `<svg ${SVG_ATTRS}><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>`;
const CLOUD_SVG = `<svg ${SVG_ATTRS}><path d="M7 18h10a4 4 0 0 0 .8-7.92A6 6 0 0 0 6.1 11.4 3.5 3.5 0 0 0 7 18Z"/></svg>`;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function locationName(location: Location): string {
  return (
    location.weather.area || `${location.latitude.toFixed(3)}, ${location.longitude.toFixed(3)}`
  );
}

function labelValue(location: Location): string {
  const { temperature_c: temperature, condition } = location.weather;
  if (typeof temperature === 'number' && Number.isFinite(temperature)) {
    return formatTemperature(temperature);
  }
  return condition || formatTemperature(null);
}

/**
 * Frosted label bubble with a dot pin underneath. The icon anchor sits on the dot,
 * so the bubble floats above the location like Apple Weather's map labels.
 */
export function createPinIcon(location: Location, { selected, variant }: PinOptions): L.DivIcon {
  // Same "fair → sun" rule as HourlyStrip.
  const isFair = location.weather.condition?.toLowerCase().includes('fair') ?? false;
  const glyph = isFair ? SUN_SVG : CLOUD_SVG;
  const name = escapeHtml(locationName(location));
  const value = escapeHtml(labelValue(location));
  const nameHtml = variant === 'fullscreen' ? `<span class="weather-pin__name">${name}</span>` : '';

  const classes = ['weather-pin', `weather-pin--${variant}`];
  if (selected) classes.push('weather-pin--selected');
  if (isFair) classes.push('weather-pin--fair');

  return L.divIcon({
    className: classes.join(' '),
    // Zero-size box anchored at the coordinate; the CSS positions the label above it.
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    html: `
      <div class="weather-pin__label" title="${name}">
        <span class="weather-pin__glyph">${glyph}</span>
        ${nameHtml}
        <span class="weather-pin__value">${value}</span>
      </div>
      <span class="weather-pin__dot"></span>`,
  });
}
