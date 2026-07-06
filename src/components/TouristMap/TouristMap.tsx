import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { lugares } from '../../data/tourismData';

const icon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function TouristMap() {
  return (
    <MapContainer className="map" center={[-20.1, -66.2]} zoom={6} scrollWheelZoom>
      <TileLayer attribution="&copy; OpenStreetMap" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {lugares.map((lugar) => (
        <Marker key={lugar.id} position={[lugar.lat, lugar.lng]} icon={icon}>
          <Popup>
            <strong>{lugar.nombre}</strong>
            <p>{lugar.descripcion}</p>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default TouristMap;
