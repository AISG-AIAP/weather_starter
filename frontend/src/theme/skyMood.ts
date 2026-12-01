/** Moods used by the "Condition-Reactive Sky" theme. Each has a gradient + accents in index.css. */
export type SkyMood = 'fair' | 'cloudy' | 'showers' | 'thundery' | 'night';

export const SKY_MOODS: SkyMood[] = ['fair', 'cloudy', 'showers', 'thundery', 'night'];

/** Approximate Singapore daylight; sunrise/sunset only drift ~30 min across the year. */
const SUNRISE_HOUR = 7;
const SUNSET_HOUR = 19;

/** Singapore is UTC+8 with no daylight saving, so this needs no timezone database. */
export function isSingaporeNight(date: Date): boolean {
  const hour = (date.getUTCHours() + 8) % 24;
  return hour < SUNRISE_HOUR || hour >= SUNSET_HOUR;
}

/**
 * Maps a data.gov.sg forecast string (e.g. "Thundery Showers", "Partly Cloudy (Night)") to a mood.
 * Rain and storms win over time of day; otherwise night wins over cloud and fair skies.
 */
export function skyMoodFor(condition: string | null | undefined, isNight: boolean): SkyMood {
  const text = condition?.toLowerCase() ?? '';
  if (text.includes('thunder')) return 'thundery';
  if (/shower|rain|drizzle/.test(text)) return 'showers';
  if (isNight || text.includes('(night)')) return 'night';
  if (/cloud|overcast|haz|mist|fog|wind/.test(text)) return 'cloudy';
  return 'fair';
}
