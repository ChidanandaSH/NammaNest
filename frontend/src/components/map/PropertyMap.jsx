import { useState, useCallback, useRef } from 'react';
import Map, { Marker, Popup, NavigationControl, FullscreenControl, GeolocateControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { formatPrice } from '../../utils/formatters';
import { BENGALURU_CENTER, BENGALURU_DEFAULT_ZOOM } from '../../utils/constants';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

// Map style options
export const MAP_STYLES = {
  streets: 'mapbox://styles/mapbox/streets-v12',
  satellite: 'mapbox://styles/mapbox/satellite-streets-v12',
  light: 'mapbox://styles/mapbox/light-v11',
  dark: 'mapbox://styles/mapbox/dark-v11',
  outdoor: 'mapbox://styles/mapbox/outdoors-v12',
};

/**
 * Price bubble marker component
 */
function PriceMarker({ property, onClick, isSelected }) {
  const price = property.listing_type === 'RENT' ? property.monthly_rent : property.price;
  const label = price
    ? property.listing_type === 'RENT'
      ? `₹${Math.round(parseFloat(price) / 1000)}K`
      : parseFloat(price) >= 10000000
        ? `₹${(parseFloat(price) / 10000000).toFixed(1)}Cr`
        : `₹${(parseFloat(price) / 100000).toFixed(0)}L`
    : '📍';

  return (
    <div
      onClick={onClick}
      className="cursor-pointer select-none"
      style={{ transform: 'translate(-50%, -100%)' }}
    >
      <div
        style={{
          background: isSelected ? '#ea580c' : '#f97316',
          color: 'white',
          padding: '4px 10px',
          borderRadius: '20px',
          fontSize: '11px',
          fontWeight: '700',
          whiteSpace: 'nowrap',
          boxShadow: isSelected
            ? '0 4px 16px rgba(234,88,12,0.5)'
            : '0 2px 8px rgba(0,0,0,0.25)',
          border: '2px solid white',
          fontFamily: '-apple-system, sans-serif',
          transition: 'all 0.15s ease',
          transform: isSelected ? 'scale(1.15)' : 'scale(1)',
        }}
      >
        {label}
      </div>
      {/* Triangle pointer */}
      <div style={{
        width: 0,
        height: 0,
        borderLeft: '5px solid transparent',
        borderRight: '5px solid transparent',
        borderTop: `6px solid ${isSelected ? '#ea580c' : '#f97316'}`,
        margin: '0 auto',
      }} />
    </div>
  );
}

/**
 * Main SearchResults map with multiple property markers
 */
export default function PropertyMap({
  properties = [],
  onBoundsChange,
  height = '100%',
  initialViewState,
}) {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [mapStyle, setMapStyle] = useState(MAP_STYLES.streets);
  const [viewState, setViewState] = useState(
    initialViewState || {
      longitude: BENGALURU_CENTER[1],
      latitude: BENGALURU_CENTER[0],
      zoom: BENGALURU_DEFAULT_ZOOM,
    }
  );

  const mapRef = useRef(null);

  const validProperties = properties.filter(
    (p) =>
      p.latitude &&
      p.longitude &&
      !isNaN(parseFloat(p.latitude)) &&
      !isNaN(parseFloat(p.longitude))
  );

  const handleMove = useCallback(
    (evt) => {
      setViewState(evt.viewState);
    },
    []
  );

  const handleMoveEnd = useCallback(
    (evt) => {
      if (onBoundsChange && mapRef.current) {
        const bounds = mapRef.current.getMap().getBounds();
        onBoundsChange({
          north: bounds.getNorth(),
          south: bounds.getSouth(),
          east: bounds.getEast(),
          west: bounds.getWest(),
        });
      }
    },
    [onBoundsChange]
  );

  if (!MAPBOX_TOKEN) {
    return (
      <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-r-2xl" style={{ height }}>
        <p className="text-gray-500 text-sm text-center p-4">
          Mapbox token missing.<br />Add <code>VITE_MAPBOX_TOKEN</code> to .env
        </p>
      </div>
    );
  }

  return (
    <div style={{ height, width: '100%', position: 'relative' }}>
      <Map
        ref={mapRef}
        {...viewState}
        onMove={handleMove}
        onMoveEnd={handleMoveEnd}
        style={{ width: '100%', height: '100%' }}
        mapStyle={mapStyle}
        mapboxAccessToken={MAPBOX_TOKEN}
        onClick={() => setSelectedProperty(null)}
      >
        {/* Map controls */}
        <NavigationControl position="top-right" />
        <FullscreenControl position="top-right" />
        <GeolocateControl
          position="top-right"
          trackUserLocation
          showUserHeading
        />

        {/* Property markers */}
        {validProperties.map((property) => (
          <Marker
            key={property.id}
            longitude={parseFloat(property.longitude)}
            latitude={parseFloat(property.latitude)}
            anchor="bottom"
          >
            <PriceMarker
              property={property}
              isSelected={selectedProperty?.id === property.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProperty(
                  selectedProperty?.id === property.id ? null : property
                );
              }}
            />
          </Marker>
        ))}

        {/* Selected property popup */}
        {selectedProperty && (
          <Popup
            longitude={parseFloat(selectedProperty.longitude)}
            latitude={parseFloat(selectedProperty.latitude)}
            anchor="top"
            offset={[0, 10]}
            onClose={() => setSelectedProperty(null)}
            closeButton={true}
            closeOnClick={false}
            maxWidth="220px"
            className="property-popup"
          >
            <div style={{ padding: '4px', fontFamily: '-apple-system, sans-serif', minWidth: '180px' }}>
              {/* Property image */}
              {selectedProperty.images?.[0]?.image && (
                <img
                  src={selectedProperty.images[0].image}
                  alt={selectedProperty.title}
                  style={{
                    width: '100%',
                    height: '90px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '8px',
                  }}
                />
              )}

              <p style={{ fontWeight: '700', fontSize: '13px', color: '#1f2937', marginBottom: '2px', lineHeight: 1.3 }}>
                {selectedProperty.title}
              </p>
              <p style={{ fontSize: '14px', fontWeight: '700', color: '#f97316', marginBottom: '2px' }}>
                {formatPrice(
                  selectedProperty.listing_type === 'RENT'
                    ? selectedProperty.monthly_rent
                    : selectedProperty.price,
                  selectedProperty.listing_type
                )}
              </p>
              <p style={{ fontSize: '11px', color: '#6b7280', marginBottom: '8px' }}>
                {selectedProperty.bedrooms > 0 && `${selectedProperty.bedrooms} BHK · `}
                {selectedProperty.locality_name || selectedProperty.locality?.name || 'Bengaluru'}
              </p>
              <a
                href={`/property/${selectedProperty.id}`}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  background: '#f97316',
                  color: 'white',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                View Property →
              </a>
            </div>
          </Popup>
        )}
      </Map>

      {/* Map style switcher */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: 10,
          zIndex: 10,
          display: 'flex',
          gap: 4,
          background: 'rgba(255,255,255,0.95)',
          borderRadius: 10,
          padding: '4px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}
      >
        {[
          { key: 'streets', label: 'Map', style: MAP_STYLES.streets },
          { key: 'satellite', label: 'Sat', style: MAP_STYLES.satellite },
          { key: 'light', label: 'Light', style: MAP_STYLES.light },
        ].map(({ key, label, style }) => (
          <button
            key={key}
            onClick={() => setMapStyle(style)}
            style={{
              fontSize: '10px',
              fontWeight: '600',
              padding: '3px 8px',
              borderRadius: 6,
              border: 'none',
              cursor: 'pointer',
              background: mapStyle === style ? '#f97316' : 'transparent',
              color: mapStyle === style ? 'white' : '#374151',
              transition: 'all 0.15s',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Property count */}
      {validProperties.length > 0 && (
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.95)',
            borderRadius: 20,
            padding: '4px 12px',
            fontSize: '11px',
            fontWeight: '600',
            color: '#374151',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            zIndex: 10,
          }}
        >
          {validProperties.length} propert{validProperties.length === 1 ? 'y' : 'ies'} on map
        </div>
      )}
    </div>
  );
}

/**
 * Single property detail map
 */
export function SinglePropertyMap({ latitude, longitude, title, height = '300px' }) {
  const [mapStyle, setMapStyle] = useState(MAP_STYLES.streets);

  if (!latitude || !longitude || !MAPBOX_TOKEN) {
    return (
      <div
        className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-2xl"
        style={{ height }}
      >
        <p className="text-gray-400 text-sm">Location not available</p>
      </div>
    );
  }

  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  return (
    <div style={{ height, borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
      <Map
        initialViewState={{ longitude: lng, latitude: lat, zoom: 15 }}
        style={{ width: '100%', height: '100%' }}
        mapStyle={mapStyle}
        mapboxAccessToken={MAPBOX_TOKEN}
      >
        <NavigationControl position="top-right" />
        <Marker longitude={lng} latitude={lat} anchor="bottom">
          <div style={{ fontSize: 28 }}>📍</div>
        </Marker>
      </Map>

      {/* Style switcher */}
      <div style={{
        position: 'absolute', bottom: 10, left: 10, zIndex: 10,
        display: 'flex', gap: 4,
        background: 'rgba(255,255,255,0.95)', borderRadius: 8, padding: '3px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
      }}>
        {[
          { key: 'streets', label: 'Map', style: MAP_STYLES.streets },
          { key: 'satellite', label: 'Satellite', style: MAP_STYLES.satellite },
        ].map(({ key, label, style }) => (
          <button
            key={key}
            onClick={() => setMapStyle(style)}
            style={{
              fontSize: '10px', fontWeight: '600', padding: '3px 8px',
              borderRadius: 5, border: 'none', cursor: 'pointer',
              background: mapStyle === style ? '#f97316' : 'transparent',
              color: mapStyle === style ? 'white' : '#374151',
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Interactive location picker for property creation form
 */
export function LocationPickerMap({ initialLat, initialLng, onChange, height = '350px' }) {
  const [marker, setMarker] = useState(
    initialLat && initialLng
      ? { latitude: parseFloat(initialLat), longitude: parseFloat(initialLng) }
      : null
  );
  const [mapStyle, setMapStyle] = useState(MAP_STYLES.streets);

  const handleMapClick = useCallback(
    (evt) => {
      const { lngLat } = evt;
      const newMarker = { latitude: lngLat.lat, longitude: lngLat.lng };
      setMarker(newMarker);
      onChange(lngLat.lat, lngLat.lng);
    },
    [onChange]
  );

  if (!MAPBOX_TOKEN) {
    return (
      <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-2xl" style={{ height }}>
        <p className="text-gray-500 text-sm">Mapbox token missing</p>
      </div>
    );
  }

  return (
    <div style={{ borderRadius: '16px', overflow: 'hidden' }}>
      <div style={{ height, position: 'relative' }}>
        <Map
          initialViewState={{
            longitude: initialLng ? parseFloat(initialLng) : BENGALURU_CENTER[1],
            latitude: initialLat ? parseFloat(initialLat) : BENGALURU_CENTER[0],
            zoom: initialLat ? 15 : BENGALURU_DEFAULT_ZOOM,
          }}
          style={{ width: '100%', height: '100%' }}
          mapStyle={mapStyle}
          mapboxAccessToken={MAPBOX_TOKEN}
          onClick={handleMapClick}
          cursor="crosshair"
        >
          <NavigationControl position="top-right" />

          {marker && (
            <Marker
              longitude={marker.longitude}
              latitude={marker.latitude}
              anchor="bottom"
              draggable
              onDragEnd={(evt) => {
                const newMarker = { latitude: evt.lngLat.lat, longitude: evt.lngLat.lng };
                setMarker(newMarker);
                onChange(evt.lngLat.lat, evt.lngLat.lng);
              }}
            >
              <div style={{ fontSize: 32, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>📍</div>
            </Marker>
          )}
        </Map>

        {/* Style switcher */}
        <div style={{
          position: 'absolute', bottom: 10, left: 10, zIndex: 10,
          display: 'flex', gap: 4,
          background: 'rgba(255,255,255,0.95)', borderRadius: 8, padding: '3px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        }}>
          {[
            { key: 'streets', label: 'Map', style: MAP_STYLES.streets },
            { key: 'satellite', label: 'Satellite', style: MAP_STYLES.satellite },
          ].map(({ key, label, style }) => (
            <button
              key={key}
              onClick={() => setMapStyle(style)}
              style={{
                fontSize: '10px', fontWeight: '600', padding: '3px 8px',
                borderRadius: 5, border: 'none', cursor: 'pointer',
                background: mapStyle === style ? '#f97316' : 'transparent',
                color: mapStyle === style ? 'white' : '#374151',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Instruction & coordinates */}
      <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-b-xl px-4 py-2.5 flex items-center justify-between">
        <p className="text-xs text-orange-700 dark:text-orange-400">
          {marker
            ? '📍 Drag the pin to adjust. Click anywhere to repin.'
            : '👆 Click on the map to pin the property location'}
        </p>
        {marker && (
          <p className="text-xs font-mono text-gray-500 dark:text-gray-400 ml-2">
            {marker.latitude.toFixed(5)}, {marker.longitude.toFixed(5)}
          </p>
        )}
      </div>
    </div>
  );
}