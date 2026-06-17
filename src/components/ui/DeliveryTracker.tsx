import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  Map,
  AdvancedMarker,
  useMap
} from '@vis.gl/react-google-maps';
import { motion } from 'motion/react';
import { Truck, MapPin, Navigation } from 'lucide-react';

interface DeliveryTrackerProps {
  destination: { lat: number; lng: number };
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

// Mock warehouse location in Karachi
const WAREHOUSE = { lat: 24.8719, lng: 67.0593 };

const TrackingPath = ({ destination }: { destination: { lat: number; lng: number } }) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const path = new google.maps.Polyline({
      path: [WAREHOUSE, destination],
      geodesic: true,
      strokeColor: '#FFD700', // Brand Yellow
      strokeOpacity: 1.0,
      strokeWeight: 4,
      icons: [{
        icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, scale: 4 },
        offset: '0',
        repeat: '20px'
      }],
    });

    path.setMap(map);

    const bounds = new google.maps.LatLngBounds();
    bounds.extend(WAREHOUSE);
    bounds.extend(destination);
    map.fitBounds(bounds, 50);

    return () => path.setMap(null);
  }, [map, destination]);

  return null;
};

export const DeliveryTracker: React.FC<DeliveryTrackerProps> = ({ destination }) => {
  const [truckPos, setTruckPos] = useState(WAREHOUSE);

  // Simple animation of truck moving
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 0.01;
      if (progress > 0.7) { // Stop at 70% for "Shipped" status
        clearInterval(interval);
        return;
      }
      
      setTruckPos({
        lat: WAREHOUSE.lat + (destination.lat - WAREHOUSE.lat) * progress,
        lng: WAREHOUSE.lng + (destination.lng - WAREHOUSE.lng) * progress
      });
    }, 100);

    return () => clearInterval(interval);
  }, [destination]);

  if (!hasValidKey(API_KEY)) {
    return (
      <div className="bg-black text-white p-6 rounded-3xl border-4 border-brand-yellow space-y-4">
        <div className="flex items-center space-x-3 text-brand-yellow">
          <Truck size={24} className="animate-bounce" />
          <h4 className="text-sm font-black uppercase italic tracking-tighter">Live Tracking Active (Offline)</h4>
        </div>
        <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest leading-relaxed">
          Real-time logistics maps require a valid Google Maps API Key.
        </p>
        <div className="text-left text-[9px] text-white/40 space-y-1 border-t border-white/10 pt-3 leading-relaxed">
          <p><strong>To enable full interactive 3D map features:</strong></p>
          <p><strong>1.</strong> Add your key under ⚙️ <strong>Settings menu</strong> (top-right corner) with name <code>GOOGLE_MAPS_PLATFORM_KEY</code></p>
          <p><strong>2.</strong> The applet will reload with high-precision routing automatic overlays.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-brand-yellow rounded-full animate-ping" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-yellow italic">Live Tracking Active</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-white/40">In Transit: Sector 4</span>
      </div>

      <div className="relative h-64 rounded-3xl overflow-hidden border-4 border-white/10 bg-zinc-900 shadow-inner">
        <APIProvider apiKey={API_KEY}>
          <Map
            defaultCenter={WAREHOUSE}
            defaultZoom={12}
            mapId="bf51a910020fa25a"
            disableDefaultUI={true}
            className="w-full h-full grayscale opacity-80"
          />
          <TrackingPath destination={destination} />
          
          {/* Warehouse Marker */}
          <AdvancedMarker position={WAREHOUSE}>
            <div className="bg-black text-white p-2 rounded-lg border border-white/20 shadow-xl">
              <Navigation size={16} />
            </div>
          </AdvancedMarker>

          {/* Destination Marker */}
          <AdvancedMarker position={destination}>
            <div className="bg-brand-yellow text-black p-2 rounded-full border-2 border-black shadow-2xl">
              <MapPin size={20} />
            </div>
          </AdvancedMarker>

          {/* Animated Truck */}
          <AdvancedMarker position={truckPos}>
            <motion.div 
               animate={{ scale: [1, 1.2, 1] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="bg-brand-red text-white p-2 rounded-xl shadow-2xl border-2 border-white"
            >
              <Truck size={20} />
            </motion.div>
          </AdvancedMarker>
        </APIProvider>

        <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-2xl border border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-yellow text-black p-2 rounded-lg">
               <Clock size={14} className="animate-spin-slow" />
            </div>
            <div>
              <p className="text-[8px] font-black text-white/50 uppercase tracking-widest">Est. Arrival</p>
              <p className="text-[10px] font-black text-white uppercase italic">34 Minutes</p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-[8px] font-black text-white/50 uppercase tracking-widest">Protocol</p>
             <p className="text-[10px] font-black text-brand-yellow uppercase italic">Priority One</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Clock = ({ className, size = 14 }: { className?: string, size?: number }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    width={size}
    height={size}
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
