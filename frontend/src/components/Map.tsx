import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Entreprise } from '../types';

// Fix pour les icônes Leaflet avec Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Icône verte pour entreprise disponible
const greenIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Icône rouge pour entreprise occupée
const redIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapProps {
  entreprises: Entreprise[];
  onEntrepriseClick: (entreprise: Entreprise) => void;
  searchRadius?: { lat: number; lng: number; radius: number } | null;
}

const MapUpdater: React.FC<{ searchRadius: MapProps['searchRadius'] }> = ({ searchRadius }) => {
  const map = useMap();

  useEffect(() => {
    if (searchRadius) {
      map.setView([searchRadius.lat, searchRadius.lng], 10);
    }
  }, [searchRadius, map]);

  return null;
};

const Map: React.FC<MapProps> = ({ entreprises, onEntrepriseClick, searchRadius }) => {
  // Centre de la Nouvelle-Aquitaine (approximatif)
  const defaultCenter: [number, number] = [45.5, 0.0];
  const defaultZoom = 7;

  return (
    <MapContainer
      center={defaultCenter}
      zoom={defaultZoom}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapUpdater searchRadius={searchRadius} />

      {searchRadius && (
        <Circle
          center={[searchRadius.lat, searchRadius.lng]}
          radius={searchRadius.radius * 1000}
          pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.1 }}
        />
      )}

      {entreprises.map((entreprise) => (
        <Marker
          key={entreprise.id}
          position={[entreprise.latitude, entreprise.longitude]}
          icon={entreprise.estOccupe ? redIcon : greenIcon}
          eventHandlers={{
            click: () => onEntrepriseClick(entreprise),
          }}
        >
          <Popup>
            <div className="popup-content">
              <h3>{entreprise.nom}</h3>
              <p className={`status ${entreprise.estOccupe ? 'occupied' : 'available'}`}>
                {entreprise.estOccupe ? '🔴 Occupée' : '🟢 Disponible'}
              </p>
              <p>{entreprise.adresse}</p>
              <p>{entreprise.ville} - {entreprise.codePostal}</p>
              <p><strong>Filière:</strong> {entreprise.filiere.nom}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;
