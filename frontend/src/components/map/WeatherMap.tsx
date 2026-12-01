import { useEffect, useMemo } from 'react';
import { AttributionControl, MapContainer, Marker, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useTheme } from '../../theme/ThemeProvider';
import { useSky } from '../../theme/SkyProvider';
import { createPinIcon, locationName, type MapVariant } from './pinIcon';
import type { Location } from '../../types';

const SINGAPORE_CENTER: L.LatLngTuple = [1.3521, 103.8198];
// Singapore plus a margin, so labels near the coast are not pushed off-screen.
const SINGAPORE_BOUNDS: L.LatLngBoundsExpression = [
  [1.05, 103.45],
  [1.65, 104.25],
];

interface WeatherMapProps {
  locations: Location[];
  selectedId: number | null;
  interactive: boolean;
  variant: MapVariant;
  onSelectLocation?: (id: number) => void;
}

export function WeatherMap({
  locations,
  selectedId,
  interactive,
  variant,
  onSelectLocation,
}: WeatherMapProps) {
  const { theme } = useTheme();
  const { isNight } = useSky();
  const mapStyle = !isNight && theme.daytimeMap ? theme.daytimeMap : theme.map;
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={SINGAPORE_CENTER}
        zoom={11}
        minZoom={10}
        maxZoom={18}
        maxBounds={SINGAPORE_BOUNDS}
        maxBoundsViscosity={0.8}
        className="h-full w-full"
        attributionControl={false}
        zoomControl={interactive}
        dragging={interactive}
        scrollWheelZoom={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
        boxZoom={interactive}
        keyboard={interactive}
      >
        {/* Keyed by URL so switching themes swaps the basemap and its attribution cleanly. */}
        <TileLayer
          key={mapStyle.tileUrl}
          url={mapStyle.tileUrl}
          attribution={mapStyle.attribution}
          maxZoom={18}
        />
        <AttributionControl position="bottomright" prefix={false} />
        <FitToLocations locations={locations} variant={variant} />
        {locations.map((location) => (
          <PinMarker
            key={location.id}
            location={location}
            selected={location.id === selectedId}
            variant={variant}
            interactive={interactive}
            onSelect={onSelectLocation}
          />
        ))}
      </MapContainer>
      {locations.length === 0 && (
        <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center">
          <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-white/75 backdrop-blur-md">
            No saved locations
          </span>
        </div>
      )}
    </div>
  );
}

interface FitToLocationsProps {
  locations: Location[];
  variant: MapVariant;
}

/** Re-fits the view whenever the set of locations changes (add/delete), not on every refresh. */
function FitToLocations({ locations, variant }: FitToLocationsProps) {
  const map = useMap();
  const positionsKey = locations.map((l) => `${l.id}:${l.latitude},${l.longitude}`).join('|');

  useEffect(() => {
    if (locations.length === 0) {
      map.setView(SINGAPORE_CENTER, 11);
    } else if (locations.length === 1) {
      map.setView([locations[0].latitude, locations[0].longitude], 13);
    } else {
      const bounds = L.latLngBounds(locations.map((l) => [l.latitude, l.longitude]));
      // Extra top padding leaves room for the labels that sit above each pin.
      const padding = variant === 'fullscreen' ? 80 : 36;
      map.fitBounds(bounds, {
        paddingTopLeft: [padding, padding + 24],
        paddingBottomRight: [padding, padding],
        maxZoom: 14,
      });
    }
    // positionsKey captures every input that should trigger a re-fit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, positionsKey, variant]);

  return null;
}

interface PinMarkerProps {
  location: Location;
  selected: boolean;
  variant: MapVariant;
  interactive: boolean;
  onSelect?: (id: number) => void;
}

function PinMarker({ location, selected, variant, interactive, onSelect }: PinMarkerProps) {
  const map = useMap();
  const { area, condition, temperature_c: temperature } = location.weather;
  // Rebuild the icon only when what it displays changes, so Leaflet does not swap DOM needlessly.
  const icon = useMemo(
    () => createPinIcon(location, { selected, variant }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      location.id,
      area,
      condition,
      temperature,
      location.latitude,
      location.longitude,
      selected,
      variant,
    ],
  );
  const position: L.LatLngTuple = [location.latitude, location.longitude];

  return (
    <Marker
      position={position}
      icon={icon}
      interactive={interactive}
      keyboard={interactive}
      title={locationName(location)}
      alt={locationName(location)}
      zIndexOffset={selected ? 1000 : 0}
      eventHandlers={
        interactive
          ? {
              click: () => {
                onSelect?.(location.id);
                map.panTo(position, { animate: true });
              },
            }
          : undefined
      }
    />
  );
}
