import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSelectedLocation, useStore } from '../../state/store';
import { CloseIcon, MapIcon } from '../icons';
import { WeatherMap } from './WeatherMap';
import { locationName } from './pinIcon';

interface MapFullscreenProps {
  onClose: () => void;
}

/**
 * Rendered into document.body: the dashboard tiles use backdrop-filter, which makes a
 * `position: fixed` descendant position against the tile instead of the viewport.
 */
export function MapFullscreen({ onClose }: MapFullscreenProps) {
  const { locations, selectedId, select } = useStore();
  const selected = useSelectedLocation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const count = locations.length;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Weather map"
      className="fixed inset-0 z-[1100] flex flex-col bg-[var(--map-background)]"
    >
      <div className="absolute inset-0">
        <WeatherMap
          locations={locations}
          selectedId={selectedId}
          interactive
          variant="fullscreen"
          onSelectLocation={select}
        />
      </div>

      <header className="pointer-events-none relative z-[1000] flex items-start justify-between gap-3 p-4">
        <div className="pointer-events-auto rounded-2xl border border-white/15 bg-black/45 px-4 py-2.5 shadow-lg shadow-black/30 backdrop-blur-xl">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
            <MapIcon />
            <span>Map</span>
          </div>
          <div className="mt-0.5 text-sm text-white/90">
            {count === 0
              ? 'No saved locations'
              : `${count} saved location${count === 1 ? '' : 's'}`}
            {selected && <span className="text-white/55"> · {locationName(selected)}</span>}
          </div>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close map"
          title="Close (Esc)"
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/85 shadow-lg shadow-black/30 backdrop-blur-xl hover:bg-black/60 hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </header>
    </div>,
    document.body,
  );
}
