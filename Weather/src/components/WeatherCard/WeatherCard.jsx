import React, { useState, useEffect } from 'react';
import { 
  Thermometer, Droplets, Wind, Eye, Compass, Sun, Moon, 
  Sunrise, Sunset, Activity, Star, Info, CloudSun, CloudDrizzle,
  CloudRain, Snowflake, CloudLightning, ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './WeatherCard.css';

// Dynamic condition icon rendering helper
const ConditionIcon = ({ iconName, size = 48, className = '' }) => {
  switch (iconName) {
    case 'sun': return <Sun size={size} className={`text-temp ${className}`} style={{ color: '#f59e0b' }} />;
    case 'moon': return <Moon size={size} className={className} style={{ color: '#93c5fd' }} />;
    case 'cloud-sun': return <CloudSun size={size} className={className} style={{ color: '#f59e0b' }} />;
    case 'cloud': return <CloudSun size={size} className={className} style={{ color: '#cbd5e1' }} />;
    case 'cloud-cloudy': return <CloudSun size={size} className={className} style={{ color: '#94a3b8' }} />;
    case 'fog': return <Eye size={size} className={className} style={{ color: '#94a3b8' }} />;
    case 'cloud-drizzle': return <CloudDrizzle size={size} className={`text-humid ${className}`} style={{ color: '#60a5fa' }} />;
    case 'cloud-rain': return <CloudRain size={size} className={`text-humid ${className}`} style={{ color: '#3b82f6' }} />;
    case 'cloud-rain-wind': return <CloudRain size={size} className={className} style={{ color: '#1d4ed8' }} />;
    case 'cloud-snow': return <Snowflake size={size} className={className} style={{ color: '#93c5fd' }} />;
    case 'snowflake': return <Snowflake size={size} className={className} style={{ color: '#bae6fd' }} />;
    case 'cloud-lightning': return <CloudLightning size={size} className={className} style={{ color: '#c084fc' }} />;
    default: return <CloudSun size={size} className={className} />;
  }
};

export const WeatherCard = ({ report }) => {
  const { t } = useLanguage();
  const [isFavorite, setIsFavorite] = useState(false);

  // Check if current location is in favorites
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('weathersphere_favorites') || '[]');
    const exists = favs.some((f) => f.lat === report.lat && f.lon === report.lon);
    setIsFavorite(exists);
  }, [report.lat, report.lon]);

  const toggleFavorite = () => {
    const favs = JSON.parse(localStorage.getItem('weathersphere_favorites') || '[]');
    let updated;
    if (isFavorite) {
      updated = favs.filter((f) => !(f.lat === report.lat && f.lon === report.lon));
    } else {
      updated = [...favs, { 
        name: report.cityName, 
        lat: report.lat, 
        lon: report.lon,
        temp: report.temperature 
      }];
    }
    localStorage.setItem('weathersphere_favorites', JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  const aqiPercentage = Math.min((report.aqi / 300) * 100, 100);

  return (
    <div className="weather-card-container">
      {/* Alert Banner if any */}
      {report.alerts && report.alerts.map((alert, idx) => (
        <div key={idx} className="alert-banner fade-in">
          <ShieldAlert size={24} style={{ flexShrink: 0 }} />
          <div>
            <div className="alert-title">{alert.event} ({alert.severity})</div>
            <div className="alert-desc">{alert.description} <strong style={{ marginLeft: '8px' }}>Ends: {alert.ends}</strong></div>
          </div>
        </div>
      ))}

      {/* Header Panel */}
      <div className="weather-header-panel">
        <div className="city-title-section">
          <h2 className="city-name">{report.cityName}</h2>
          <button 
            className={`fav-toggle-btn ${isFavorite ? 'is-fav' : ''}`}
            onClick={toggleFavorite}
            title={isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          >
            <Star size={18} fill={isFavorite ? '#eab308' : 'none'} />
          </button>
        </div>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Lat: {report.lat.toFixed(2)}° | Lon: {report.lon.toFixed(2)}°
        </div>
      </div>

      {/* Primary Display */}
      <div className="weather-main-display">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <ConditionIcon iconName={report.condition.icon} size={64} />
          <span className="temp-large">{Math.round(report.temperature)}°C</span>
        </div>
        <div className="condition-block">
          <span className="condition-text">{report.condition.text}</span>
          <span className="feels-like-text">{t('feelsLike')}: {Math.round(report.feelsLike)}°C</span>
        </div>
      </div>

      {/* Weather Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-item-card">
          <div className="metric-label-row">
            <Thermometer size={16} className="metric-icon" style={{ color: 'var(--color-temp)' }} />
            <span>{t('temperature')}</span>
          </div>
          <span className="metric-value">{Math.round(report.temperature)}°C</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Droplets size={16} className="metric-icon" style={{ color: 'var(--color-humid)' }} />
            <span>{t('humidity')}</span>
          </div>
          <span className="metric-value">{report.humidity}%</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Wind size={16} className="metric-icon" style={{ color: 'var(--color-wind)' }} />
            <span>{t('windSpeed')}</span>
          </div>
          <span className="metric-value">{report.windSpeed} km/h</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Compass size={16} className="metric-icon" style={{ color: 'var(--color-press)' }} />
            <span>{t('pressure')}</span>
          </div>
          <span className="metric-value">{report.pressure} hPa</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Sun size={16} className="metric-icon" style={{ color: 'var(--color-uv)' }} />
            <span>{t('uvIndex')}</span>
          </div>
          <span className="metric-value">{report.uvIndex}</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Eye size={16} className="metric-icon" style={{ color: 'var(--color-vis)' }} />
            <span>{t('visibility')}</span>
          </div>
          <span className="metric-value">{(report.visibility / 1000).toFixed(1)} km</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Sunrise size={16} className="metric-icon" style={{ color: '#f59e0b' }} />
            <span>{t('sunrise')}</span>
          </div>
          <span className="metric-value">{report.sunrise}</span>
        </div>

        <div className="metric-item-card">
          <div className="metric-label-row">
            <Sunset size={16} className="metric-icon" style={{ color: '#ec4899' }} />
            <span>{t('sunset')}</span>
          </div>
          <span className="metric-value">{report.sunset}</span>
        </div>
      </div>

      {/* Air Quality Index Panel */}
      <div className="aqi-panel glass-card">
        <div className="aqi-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} style={{ color: report.aqiDetails.info.color }} />
            <span className="aqi-title">{t('airQuality')}</span>
          </div>
          <span 
            className="aqi-badge" 
            style={{ backgroundColor: report.aqiDetails.info.color }}
          >
            AQI {report.aqi} - {report.aqiDetails.info.label}
          </span>
        </div>

        <div className="aqi-bar-container">
          <div 
            className="aqi-progress-bar" 
            style={{ 
              width: `${aqiPercentage}%`, 
              backgroundColor: report.aqiDetails.info.color 
            }}
          />
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          {report.aqiDetails.info.desc}
        </p>

        {/* AQI Pollutants */}
        <div className="aqi-details-subgrid">
          <div className="aqi-sub-item">
            <span className="aqi-sub-val">{report.aqiDetails.pm2_5.toFixed(1)}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PM2.5 (µg/m³)</span>
          </div>
          <div className="aqi-sub-item">
            <span className="aqi-sub-val">{report.aqiDetails.pm10.toFixed(1)}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PM10 (µg/m³)</span>
          </div>
          <div className="aqi-sub-item">
            <span className="aqi-sub-val">{report.aqiDetails.no2.toFixed(1)}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>NO₂ (µg/m³)</span>
          </div>
          <div className="aqi-sub-item">
            <span className="aqi-sub-val">{report.aqiDetails.o3.toFixed(1)}</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>O₃ (µg/m³)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default WeatherCard;
