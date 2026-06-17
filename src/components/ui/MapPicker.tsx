import React, { useState, useCallback } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  MapMouseEvent,
  useMap
} from '@vis.gl/react-google-maps';
import { motion } from 'motion/react';
import { MapPin, Check, Search } from 'lucide-react';

interface MapPickerProps {
  onAddressSelect: (address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    lat: number;
    lng: number;
  }) => void;
  initialLocation?: { lat: number; lng: number };
}

const API_KEY =
  (process.env as any).GOOGLE_MAPS_PLATFORM_KEY ||
  (process.env as any).VITE_GOOGLE_MAPS_API_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = (key: string) => {
  if (!key) return false;
  const clean = key.trim();
  return clean.startsWith('AIzaSy') && clean.length > 10;
};

const MapHandler = ({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) => {
  const map = useMap();

  const handleMapClick = useCallback((ev: MapMouseEvent) => {
    if (ev.detail.latLng) {
      onLocationSelect(ev.detail.latLng.lat, ev.detail.latLng.lng);
    }
  }, [onLocationSelect]);

  return <div onClick={(e) => e.stopPropagation()} className="absolute inset-0">
    <Map
      onClick={handleMapClick}
      defaultCenter={{ lat: 24.8607, lng: 67.0011 }} // Karachi default
      defaultZoom={12}
      mapId="bf51a910020fa25a"
      disableDefaultUI={true}
      className="w-full h-full"
    />
  </div>;
};

export const MapPicker: React.FC<MapPickerProps> = ({ onAddressSelect, initialLocation }) => {
  const [markerLocation, setMarkerLocation] = useState(initialLocation || { lat: 24.8607, lng: 67.0011 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reverseGeocode = async (lat: number, lng: number) => {
    setLoading(true);
    setError(null);
    try {
      const geocoder = new google.maps.Geocoder();
      const response = await geocoder.geocode({ location: { lat, lng } });

      if (response.results[0]) {
        const result = response.results[0];
        const components = result.address_components;
        
        let street = '';
        let city = '';
        let state = '';
        let zipCode = '';

        components.forEach(comp => {
          if (comp.types.includes('route')) street = comp.long_name;
          if (comp.types.includes('locality')) city = comp.long_name;
          if (comp.types.includes('administrative_area_level_1')) state = comp.long_name;
          if (comp.types.includes('postal_code')) zipCode = comp.long_name;
        });

        onAddressSelect({
          street: street || result.formatted_address,
          city,
          state,
          zipCode,
          lat,
          lng
        });
      }
    } catch (err) {
      console.error('Geocoding error:', err);
      setError('Could not fetch address details for this location.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocationSelect = (lat: number, lng: number) => {
    setMarkerLocation({ lat, lng });
    reverseGeocode(lat, lng);
  };

  if (!hasValidKey(API_KEY)) {
    return (
      <div className="bg-red-50 p-8 rounded-[32px] border-2 border-red-100 text-center space-y-4">
        <MapPin className="mx-auto text-brand-red animate-bounce" size={32} />
        <p className="text-xs font-black uppercase tracking-widest text-brand-red">Google Maps API Key Required</p>
        <div className="text-left text-[10px] text-gray-600 space-y-2 max-w-xs mx-auto border-t border-red-100 pt-3 leading-relaxed font-semibold">
          <p>This map component requires a Google Maps API Key to run.</p>
          <p><strong>To set up your key:</strong></p>
          <p><strong>1.</strong> Get an API Key: <a href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais" target="_blank" rel="noopener" className="underline text-brand-red">Get an API Key</a></p>
          <p><strong>2.</strong> Add the key as a secret under the ⚙️ <strong>Settings menu</strong> (top-right corner) with name <code>GOOGLE_MAPS_PLATFORM_KEY</code></p>
          <p><strong>3.</strong> The application will automatically rebuild and render your map immediately!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative h-64 sm:h-80 rounded-[32px] overflow-hidden border-4 border-brand-yellow shadow-xl">
        <APIProvider apiKey={API_KEY}>
          <MapHandler onLocationSelect={handleLocationSelect} />
          {markerLocation && (
             <AdvancedMarker position={markerLocation}>
                <div className="bg-black text-brand-yellow p-2 rounded-full shadow-2xl border-2 border-brand-yellow -translate-y-1/2">
                  <MapPin size={24} />
                </div>
             </AdvancedMarker>
          )}
        </APIProvider>
        
        {loading && (
          <div className="absolute inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="w-8 h-8 border-4 border-brand-yellow border-t-black rounded-full animate-spin"></div>
          </div>
        )}
      </div>
      
      <div className="flex items-center justify-between px-4">
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          {markerLocation ? `LAT: ${markerLocation.lat.toFixed(4)} | LNG: ${markerLocation.lng.toFixed(4)}` : 'Tap to select location'}
        </p>
        {error && <p className="text-[10px] font-black uppercase text-brand-red tracking-widest">{error}</p>}
        {!error && markerLocation && <div className="flex items-center space-x-2 text-green-500">
          <Check size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest">Location Locked</span>
        </div>}
      </div>
    </div>
  );
};
