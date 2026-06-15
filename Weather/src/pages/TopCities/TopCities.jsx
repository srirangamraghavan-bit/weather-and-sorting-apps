import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sun, Moon, CloudSun, CloudDrizzle, CloudRain, Snowflake, 
  CloudLightning, ShieldAlert, Loader
} from 'lucide-react';
import { getWeatherData, getWeatherCondition } from '../../utils/weatherApi';
import { useLanguage } from '../../context/LanguageContext';
import './TopCities.css';

// 10 Cities coordinates
const TOP_CITIES_COORDS = [
  { name: 'Hyderabad', country: 'India', lat: 17.3850, lon: 78.4867 },
  { name: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090 },
  { name: 'Mumbai', country: 'India', lat: 19.0760, lon: 72.8777 },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278 },
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060 },
  { name: 'Tokyo', country: 'Japan', lat: 35.6762, lon: 139.6503 },
  { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522 },
  { name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708 },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093 },
  { name: 'Singapore', country: 'Singapore', lat: 1.3521, lon: 103.8198 }
];

// Weather icons helper
const ConditionIcon = ({ iconName, size = 32, className = '' }) => {
  switch (iconName) {
    case 'sun': return <Sun size={size} className={className} style={{ color: '#f59e0b' }} />;
    case 'moon': return <Moon size={size} className={className} style={{ color: '#93c5fd' }} />;
    case 'cloud-sun': return <CloudSun size={size} className={className} style={{ color: '#f59e0b' }} />;
    case 'cloud': return <CloudSun size={size} className={className} style={{ color: '#cbd5e1' }} />;
    case 'cloud-cloudy': return <CloudSun size={size} className={className} style={{ color: '#94a3b8' }} />;
    case 'fog': return <CloudSun size={size} className={className} style={{ color: '#94a3b8' }} />;
    case 'cloud-drizzle': return <CloudDrizzle size={size} className={className} style={{ color: '#60a5fa' }} />;
    case 'cloud-rain': return <CloudRain size={size} className={className} style={{ color: '#3b82f6' }} />;
    case 'cloud-rain-wind': return <CloudRain size={size} className={className} style={{ color: '#1d4ed8' }} />;
    case 'cloud-snow': return <Snowflake size={size} className={className} style={{ color: '#93c5fd' }} />;
    case 'snowflake': return <Snowflake size={size} className={className} style={{ color: '#bae6fd' }} />;
    case 'cloud-lightning': return <CloudLightning size={size} className={className} style={{ color: '#c084fc' }} />;
    default: return <CloudSun size={size} className={className} />;
  }
};

export const TopCities = () => {
  const { t } = useLanguage();
  const [citiesData, setCitiesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllCities = async () => {
      setLoading(true);
      setError(null);
      try {
        const promises = TOP_CITIES_COORDS.map(async (city) => {
          const res = await getWeatherData(city.lat, city.lon);
          const condition = getWeatherCondition(res.current.weather_code, res.current.is_day);
          return {
            ...city,
            temp: res.current.temperature_2m,
            weatherCode: res.current.weather_code,
            condition
          };
        });

        const results = await Promise.all(promises);
        setCitiesData(results);
      } catch (err) {
        console.error('Error fetching top cities:', err);
        setError(t('errorGeneric'));
      } finally {
        setLoading(false);
      }
    };

    fetchAllCities();
  }, [t]);

  return (
    <div className="fade-in" style={{ width: '100%' }}>
      <h1 className="section-title">{t('topCities')}</h1>
      <p className="section-subtitle">Live weather updates across major global metropolitan centers</p>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Downloading global weather telemetry...</p>
        </div>
      ) : error ? (
        <div className="error-panel">
          <ShieldAlert size={40} />
          <span className="error-title">{error}</span>
          <button className="glass-btn" onClick={() => window.location.reload()}>Try Again</button>
        </div>
      ) : (
        <div className="top-cities-grid fade-in">
          {citiesData.map((city) => (
            <Link
              key={city.name}
              to={`/dashboard?lat=${city.lat}&lon=${city.lon}&name=${encodeURIComponent(city.name + ', ' + city.country)}`}
              className="top-city-card"
            >
              <div className="top-city-details">
                <span className="top-city-name">{city.name}</span>
                <span className="top-city-country">{city.country}</span>
                <span className="top-city-condition">{city.condition.text}</span>
              </div>
              <div className="top-city-right">
                <ConditionIcon iconName={city.condition.icon} size={28} />
                <span className="top-city-temp">{Math.round(city.temp)}°C</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
export default TopCities;
