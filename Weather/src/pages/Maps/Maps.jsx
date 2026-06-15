import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { ShieldAlert, Map as MapIcon, Loader, Thermometer } from 'lucide-react';
import { getWeatherData, getWeatherCondition } from '../../utils/weatherApi';
import { useLanguage } from '../../context/LanguageContext';
import './Maps.css';

// Fix Leaflet marker icon issue in production bundles
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Major Global Cities for Map Overlays
const GLOBAL_MONITOR_CITIES = [
  { name: 'Delhi', lat: 28.61, lon: 77.21 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Sydney', lat: -33.86, lon: 151.20 },
  { name: 'Cairo', lat: 30.04, lon: 31.23 },
  { name: 'Moscow', lat: 55.75, lon: 37.62 },
  { name: 'Rio de Janeiro', lat: -22.90, lon: -43.17 },
  { name: 'Cape Town', lat: -33.92, lon: 18.42 },
  { name: 'Reykjavik', lat: 64.14, lon: -21.94 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 }
];

// Sub-component to capture map click events
const MapClickHandler = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    }
  });
  return null;
};

export const Maps = () => {
  const { t } = useLanguage();
  const [baseLayer, setBaseLayer] = useState('dark'); // dark, standard, satellite
  const [overlayLayer, setOverlayLayer] = useState('temp'); // temp, rain, wind

  const [overlayData, setOverlayData] = useState([]);
  const [loadingOverlay, setLoadingOverlay] = useState(true);

  // Clicked Location Weather State
  const [clickedLocation, setClickedLocation] = useState(null);
  const [clickedWeather, setClickedWeather] = useState(null);
  const [loadingClicked, setLoadingClicked] = useState(false);

  // Fetch live metrics for major global cities on mount
  useEffect(() => {
    const fetchOverlayData = async () => {
      setLoadingOverlay(true);
      try {
        const promises = GLOBAL_MONITOR_CITIES.map(async (city) => {
          const res = await getWeatherData(city.lat, city.lon);
          return {
            ...city,
            temp: res.current.temperature_2m,
            rain: res.current.rain || res.current.precipitation || 0,
            wind: res.current.wind_speed_10m,
            weatherCode: res.current.weather_code,
            condition: getWeatherCondition(res.current.weather_code, res.current.is_day)
          };
        });
        const results = await Promise.all(promises);
        setOverlayData(results);
      } catch (err) {
        console.error('Error fetching global map overlay data:', err);
      } finally {
        setLoadingOverlay(false);
      }
    };
    fetchOverlayData();
  }, []);

  const handleMapClick = async (lat, lon) => {
    setClickedLocation({ lat, lon });
    setLoadingClicked(true);
    setClickedWeather(null);
    try {
      const res = await getWeatherData(lat, lon);
      const condition = getWeatherCondition(res.current.weather_code, res.current.is_day);
      setClickedWeather({
        temp: res.current.temperature_2m,
        humidity: res.current.relative_humidity_2m,
        wind: res.current.wind_speed_10m,
        conditionText: condition.text
      });
    } catch (err) {
      console.error('Map click weather fetch error:', err);
    } finally {
      setLoadingClicked(false);
    }
  };

  // Get color depending on temperature
  const getTempColor = (temp) => {
    if (temp <= 0) return '#3b82f6'; // Blue (Freezing)
    if (temp <= 15) return '#60a5fa'; // Light Blue (Cool)
    if (temp <= 25) return '#f59e0b'; // Amber (Mild)
    if (temp <= 35) return '#f97316'; // Orange (Warm)
    return '#ef4444'; // Red (Hot)
  };

  // Get color depending on rainfall
  const getRainColor = (rain) => {
    if (rain === 0) return '#94a3b8'; // Grey (Dry)
    if (rain <= 2) return '#a5f3fc'; // Cyan (Light)
    if (rain <= 5) return '#38bdf8'; // Sky Blue (Moderate)
    return '#1d4ed8'; // Dark Blue (Heavy)
  };

  // Get color depending on wind
  const getWindColor = (wind) => {
    if (wind <= 10) return '#10b981'; // Green (Gentle)
    if (wind <= 25) return '#059669'; // Emerald (Breezy)
    if (wind <= 50) return '#d97706'; // Dark Amber (Windy)
    return '#b91c1c'; // Red (Gale)
  };

  const getTileUrl = () => {
    switch (baseLayer) {
      case 'standard':
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
      case 'satellite':
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
      case 'dark':
      default:
        return 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    }
  };

  return (
    <div className="map-page-container fade-in">
      <h1 className="section-title">{t('maps')}</h1>
      <p className="section-subtitle">Interactive global weather intelligence maps</p>

      {/* Map display */}
      <div className="map-card-wrapper glass-panel">
        {loadingOverlay && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', gap: '8px' }}>
            <Loader className="spinner" size={24} />
            <span>Resolving satellite observations...</span>
          </div>
        )}

        <MapContainer 
          center={[20, 0]} 
          zoom={2.5} 
          style={{ height: '100%', width: '100%' }}
          minZoom={2}
          maxZoom={10}
        >
          <TileLayer
            url={getTileUrl()}
            attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          />

          <MapClickHandler onMapClick={handleMapClick} />

          {/* Plot clicked point marker */}
          {clickedLocation && (
            <Marker position={[clickedLocation.lat, clickedLocation.lon]}>
              <Popup>
                <div className="popup-details">
                  <div className="popup-city-title">Selected Coordinates</div>
                  {loadingClicked ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                      <Loader className="spinner" size={14} />
                      <span>Fetching local data...</span>
                    </div>
                  ) : clickedWeather ? (
                    <>
                      <div className="popup-row">
                        <span>Condition</span>
                        <span className="popup-val">{clickedWeather.conditionText}</span>
                      </div>
                      <div className="popup-row">
                        <span>Temp</span>
                        <span className="popup-val">{Math.round(clickedWeather.temp)}°C</span>
                      </div>
                      <div className="popup-row">
                        <span>Wind</span>
                        <span className="popup-val">{Math.round(clickedWeather.wind)} km/h</span>
                      </div>
                      <div className="popup-row">
                        <span>Humidity</span>
                        <span className="popup-val">{clickedWeather.humidity}%</span>
                      </div>
                      <a 
                        href={`/dashboard?lat=${clickedLocation.lat}&lon=${clickedLocation.lon}&name=Coordinates%20(${clickedLocation.lat.toFixed(2)},%20${clickedLocation.lon.toFixed(2)})`}
                        className="popup-action-btn"
                      >
                        Inspect Details
                      </a>
                    </>
                  ) : (
                    <div style={{ fontSize: '0.8rem', color: '#ef4444' }}>Unable to query weather.</div>
                  )}
                </div>
              </Popup>
            </Marker>
          )}

          {/* Plot Global Cities Overlay CircleMarkers */}
          {!loadingOverlay && overlayData.map((city) => {
            let color = '#3b82f6';
            let radius = 10;
            let valueLabel = '';

            if (overlayLayer === 'temp') {
              color = getTempColor(city.temp);
              radius = Math.max(6, Math.min(20, 8 + Math.abs(city.temp) * 0.4));
              valueLabel = `${Math.round(city.temp)}°C`;
            } else if (overlayLayer === 'rain') {
              color = getRainColor(city.rain);
              radius = city.rain === 0 ? 6 : Math.max(10, Math.min(24, 10 + city.rain * 2));
              valueLabel = `${city.rain.toFixed(1)} mm`;
            } else if (overlayLayer === 'wind') {
              color = getWindColor(city.wind);
              radius = Math.max(6, Math.min(22, 6 + city.wind * 0.3));
              valueLabel = `${Math.round(city.wind)} km/h`;
            }

            return (
              <CircleMarker
                key={`cityMap-${city.name}`}
                center={[city.lat, city.lon]}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: 0.5,
                  weight: 2
                }}
                radius={radius}
              >
                <Popup>
                  <div className="popup-details">
                    <div className="popup-city-title">{city.name}</div>
                    <div className="popup-row">
                      <span>Condition</span>
                      <span className="popup-val">{city.condition.text}</span>
                    </div>
                    <div className="popup-row">
                      <span>Temp</span>
                      <span className="popup-val">{Math.round(city.temp)}°C</span>
                    </div>
                    <div className="popup-row">
                      <span>Wind</span>
                      <span className="popup-val">{Math.round(city.wind)} km/h</span>
                    </div>
                    <div className="popup-row">
                      <span>Current Layer</span>
                      <span className="popup-val" style={{ color }}>{valueLabel}</span>
                    </div>
                    <a 
                      href={`/dashboard?lat=${city.lat}&lon=${city.lon}&name=${encodeURIComponent(city.name)}`}
                      className="popup-action-btn"
                    >
                      Open Dashboard
                    </a>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Map Control Overlay */}
        <div className="map-controls-panel glass-panel">
          <div className="map-ctrl-title">
            <MapIcon size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            <span>Base Maps</span>
          </div>
          <div className="map-ctrl-row" style={{ marginBottom: '16px' }}>
            <label className="map-radio-lbl">
              <input 
                type="radio" 
                name="baseLayer" 
                className="map-radio-input" 
                checked={baseLayer === 'dark'}
                onChange={() => setBaseLayer('dark')}
              />
              <span>Dark Matter</span>
            </label>
            <label className="map-radio-lbl">
              <input 
                type="radio" 
                name="baseLayer" 
                className="map-radio-input"
                checked={baseLayer === 'standard'}
                onChange={() => setBaseLayer('standard')}
              />
              <span>Standard Map</span>
            </label>
            <label className="map-radio-lbl">
              <input 
                type="radio" 
                name="baseLayer" 
                className="map-radio-input"
                checked={baseLayer === 'satellite'}
                onChange={() => setBaseLayer('satellite')}
              />
              <span>Satellite Imagery</span>
            </label>
          </div>

          <div className="map-ctrl-title">
            <Thermometer size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            <span>Weather Layers</span>
          </div>
          <div className="map-ctrl-row">
            <label className="map-radio-lbl">
              <input 
                type="radio" 
                name="overlayLayer" 
                className="map-radio-input"
                checked={overlayLayer === 'temp'}
                onChange={() => setOverlayLayer('temp')}
              />
              <span>Temperature</span>
            </label>
            <label className="map-radio-lbl">
              <input 
                type="radio" 
                name="overlayLayer" 
                className="map-radio-input"
                checked={overlayLayer === 'rain'}
                onChange={() => setOverlayLayer('rain')}
              />
              <span>Rainfall</span>
            </label>
            <label className="map-radio-lbl">
              <input 
                type="radio" 
                name="overlayLayer" 
                className="map-radio-input"
                checked={overlayLayer === 'wind'}
                onChange={() => setOverlayLayer('wind')}
              />
              <span>Wind Speed</span>
            </label>
          </div>
        </div>
      </div>
      <div className="glass-card" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        <p><strong>Pro-Tip:</strong> Click anywhere on the map to query the current weather forecast at those exact coordinates, or click city nodes to view real-time meteorological reports.</p>
      </div>
    </div>
  );
};
export default Maps;
