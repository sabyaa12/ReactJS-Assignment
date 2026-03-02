import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { getEmployees } from '../api';
import './Map.css';

// fix default marker icons broken by webpack/vite bundling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl:       markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl:     markerShadow,
});

// had to hardcode these, api doesnt give coordinates
const cityCoords = {
  Edinburgh:       [55.9533,   -3.1883],
  Tokyo:           [35.6762,  139.6503],
  'New York':      [40.7128,  -74.0060],
  London:          [51.5074,   -0.1278],
  'San Francisco': [37.7749, -122.4194],
  Sydney:          [-33.8688, 151.2093],
  Singapore:       [1.3521,   103.8198],
  'Hong Kong':     [22.3193,  114.1694],
  Berlin:          [52.5200,   13.4050],
  Paris:           [48.8566,    2.3522],
  Dubai:           [25.2048,   55.2708],
  'New Jersey':    [40.0583,  -74.4057],
  Zurich:          [47.3769,    8.5417],
};

export default function Map() {
  const [empData, setEmpData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getEmployees().then((data) => {
      setEmpData(data);
      setLoading(false);
    });
  }, []);

  // group employees by city so we can show count in popup
  const grouped = {};
  empData.forEach((emp) => {
    const city = emp.city || emp.City || '';
    if (!city) return;
    grouped[city] = (grouped[city] || 0) + 1;
  });

  // only show cities we have coords for
  const validCities = Object.keys(grouped).filter((c) => cityCoords[c]);

  return (
    <div className="map-page">

      {/* Navbar */}
      <nav className="map-navbar">
        <button className="map-back-btn" onClick={() => navigate('/list')}>← Back</button>
        <span className="map-brand">Employee Portal</span>
      </nav>

      <div className="map-info">
        {loading ? 'Loading…' : `${validCities.length} locations found`}
      </div>

      <div style={{ height: 'calc(100vh - 108px)', width: '100%' }}>
        <MapContainer center={[20, 10]} zoom={2} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {validCities.map((city) => (
            <Marker key={city} position={cityCoords[city]}>
              <Popup>
                <strong>{city}</strong><br />
                {grouped[city]} employee{grouped[city] > 1 ? 's' : ''}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

    </div>
  );
}
