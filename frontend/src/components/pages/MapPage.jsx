import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker issue
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',

  iconUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',

  shadowUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function MapPage() {

  // Get saved potholes from localStorage
  const potholes =
    JSON.parse(localStorage.getItem('potholes')) || [];

  return (
    <div className="flex flex-col gap-6 h-full">

      {/* Header */}
      <header>
        <h1 className="text-4xl font-bold tracking-tight mb-2">
          <span className="text-white">
            Regional
          </span>{' '}

          <span className="text-gradient">
            Mapping
          </span>
        </h1>

        <p className="text-textMuted max-w-xl font-light">
          Live geospatial visualization of detected potholes.
        </p>
      </header>

      {/* Stats */}
      <div className="glass-panel p-4 flex items-center justify-between">

        <div>
          <p className="text-sm text-textMuted">
            Total Potholes Tracked
          </p>

          <h2 className="text-3xl font-bold text-primary">
            {potholes.length}
          </h2>
        </div>

        <div className="text-right">
          <p className="text-sm text-textMuted">
            GPS Monitoring
          </p>

          <p className="text-green-400 font-mono">
            ACTIVE
          </p>
        </div>

      </div>

      {/* Map Wrapper */}
      <div
        className="glass-panel rounded-2xl overflow-hidden border border-primary/20"
        style={{
          width: '100%',
          height: '650px',
          position: 'relative'
        }}
      >

        <MapContainer
          center={[12.9716, 77.5946]}
          zoom={12}
          scrollWheelZoom={true}
          style={{
            width: '100%',
            height: '100%'
          }}
        >

          {/* OpenStreetMap Layer */}
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Dynamic Pothole Markers */}
          {potholes.map((pothole, index) => (

            <Marker
              key={index}
              position={[
                pothole.lat,
                pothole.lng
              ]}
            >

              <Popup>

                <div className="text-sm">

                  <h3 className="font-bold text-red-400 mb-2">
                    Pothole Detected
                  </h3>

                  <p>
                    Latitude:
                    {' '}
                    {pothole.lat}
                  </p>

                  <p>
                    Longitude:
                    {' '}
                    {pothole.lng}
                  </p>

                  <p className="mt-2 text-xs text-gray-400">
                    {pothole.time}
                  </p>

                </div>

              </Popup>

            </Marker>

          ))}

        </MapContainer>

      </div>

    </div>
  );
}