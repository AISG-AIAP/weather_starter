import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { useSelectedLocation } from '../state/store';
import { useTheme } from './ThemeProvider';
import { isSingaporeNight, skyMoodFor, type SkyMood } from './skyMood';

interface SkyValue {
  mood: SkyMood;
  /** Singapore clock, independent of the forecast text. Drives the day/night basemap. */
  isNight: boolean;
}

const SkyContext = createContext<SkyValue | null>(null);

const CLOCK_INTERVAL_MS = 60_000;

/**
 * Derives the sky mood from the selected location and the time of day.
 * While a reactive theme is active it mirrors the mood onto <html data-sky>, which
 * index.css uses to swap accents and card tints.
 */
export function SkyProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const selected = useSelectedLocation();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), CLOCK_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const isNight = isSingaporeNight(now);
  const mood = skyMoodFor(selected?.weather.condition, isNight);
  const reactive = Boolean(theme.reactiveSky);

  useEffect(() => {
    const root = document.documentElement;
    if (reactive) root.dataset.sky = mood;
    else delete root.dataset.sky;
  }, [reactive, mood]);

  const value = useMemo(() => ({ mood, isNight }), [mood, isNight]);
  return <SkyContext.Provider value={value}>{children}</SkyContext.Provider>;
}

export function useSky(): SkyValue {
  const ctx = useContext(SkyContext);
  if (!ctx) throw new Error('useSky must be used inside SkyProvider');
  return ctx;
}
