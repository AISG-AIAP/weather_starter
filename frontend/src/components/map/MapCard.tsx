import { useCallback, useRef, useState } from 'react';
import { useStore } from '../../state/store';
import { logInteraction } from '../../api';
import { ExpandIcon, MapIcon } from '../icons';
import { TileShell } from '../TileShell';
import { MapFullscreen } from './MapFullscreen';
import { WeatherMap } from './WeatherMap';

export function MapCard() {
  const { locations, selectedId } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const open = () => {
    setIsOpen(true);
    logInteraction('map_fullscreen_opened', {
      locationCount: locations.length,
    });
  };
  const close = useCallback(() => {
    setIsOpen(false);
    // Return focus to the card that opened the map.
    requestAnimationFrame(() => openButtonRef.current?.focus());
  }, []);

  return (
    <TileShell icon={<MapIcon />} title="Map" className="col-span-2 lg:col-span-3">
      <div className="relative h-56 overflow-hidden rounded-xl border border-white/10">
        <WeatherMap
          locations={locations}
          selectedId={selectedId}
          interactive={false}
          variant="card"
        />
        {/* Covers the static preview: click, tap, Enter or Space opens the fullscreen map. */}
        <button
          ref={openButtonRef}
          type="button"
          onClick={open}
          aria-label="Open fullscreen map"
          className="group absolute inset-0 z-[900] cursor-zoom-in rounded-xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60"
        >
          <span className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white/80 backdrop-blur-md transition group-hover:bg-black/60 group-hover:text-white">
            <ExpandIcon />
          </span>
        </button>
      </div>
      {isOpen && <MapFullscreen onClose={close} />}
    </TileShell>
  );
}
