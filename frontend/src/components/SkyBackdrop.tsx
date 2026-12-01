import { useTheme } from '../theme/ThemeProvider';
import { useSky } from '../theme/SkyProvider';
import { SKY_MOODS } from '../theme/skyMood';

/**
 * Full-window gradient layers for reactive-sky themes. CSS can't transition between
 * gradients, so every mood gets its own layer and only the active one is opaque;
 * the opacity transition in index.css produces the cross-fade.
 */
export function SkyBackdrop() {
  const { theme } = useTheme();
  const { mood } = useSky();
  if (!theme.reactiveSky) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      {SKY_MOODS.map((option) => (
        <div
          key={option}
          className={`sky-layer sky-layer--${option}`}
          style={{ opacity: option === mood ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
