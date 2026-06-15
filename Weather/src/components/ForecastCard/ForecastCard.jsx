import React, { useState } from 'react';
import { 
  Sun, Moon, CloudSun, CloudDrizzle, CloudRain, Snowflake, 
  CloudLightning, Wind, Droplets, ChevronDown, ChevronUp, Sunrise, Sunset 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './ForecastCard.css';

// Reuse Condition Icon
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

export const ForecastCard = ({ hourly, daily }) => {
  const { language, t } = useLanguage();
  const [expandedDay, setExpandedDay] = useState(null);

  const toggleDay = (idx) => {
    if (expandedDay === idx) {
      setExpandedDay(null);
    } else {
      setExpandedDay(idx);
    }
  };

  // Helper to format date string to weekday
  const getDayName = (dateStr) => {
    const date = new Date(dateStr);
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : language, options);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* 24-Hour Timeline */}
      <div>
        <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
          {t('hourlyForecast')}
        </h3>
        <div className="hourly-timeline-container">
          {hourly.map((hour, idx) => (
            <div key={idx} className="hourly-item-card">
              <span className="hourly-time">{hour.time}</span>
              <ConditionIcon iconName={hour.condition.icon} size={28} />
              <span className="hourly-temp">{Math.round(hour.temp)}°C</span>
              
              {/* Rain Probability */}
              <span className="hourly-metric" title="Precipitation Probability">
                <Droplets size={12} style={{ color: 'var(--color-humid)' }} />
                {hour.precipProb}%
              </span>

              {/* Wind Speed */}
              <span className="hourly-metric" title="Wind Speed">
                <Wind size={12} style={{ color: 'var(--color-wind)' }} />
                {Math.round(hour.windSpeed)} km/h
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day Collapsible Forecast */}
      <div>
        <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '12px', fontFamily: 'var(--font-heading)' }}>
          {t('dailyForecast')}
        </h3>
        <div className="daily-forecast-list">
          {daily.map((day, idx) => {
            const isExpanded = expandedDay === idx;
            return (
              <div key={idx} className="daily-item-card">
                <div className="daily-item-summary" onClick={() => toggleDay(idx)}>
                  <div className="daily-date-block">
                    <span className="daily-day-name">{getDayName(day.date)}</span>
                    <ConditionIcon iconName={day.condition.icon} size={24} />
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      {day.condition.text}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div className="daily-temp-range">
                      <span className="temp-max">{Math.round(day.tempMax)}°C</span>
                      <span className="temp-min">{Math.round(day.tempMin)}°C</span>
                    </div>
                    {isExpanded ? <ChevronUp size={18} className="text-muted" /> : <ChevronDown size={18} className="text-muted" />}
                  </div>
                </div>

                {/* Collapsible details drawer */}
                {isExpanded && (
                  <div className="daily-expanded-details">
                    <div className="expanded-stat-item">
                      <span className="expanded-stat-lbl">{t('feelsLike')}</span>
                      <span className="expanded-stat-val">{Math.round(day.feelsLikeMin)}°C - {Math.round(day.feelsLikeMax)}°C</span>
                    </div>

                    <div className="expanded-stat-item">
                      <span className="expanded-stat-lbl">{t('uvIndex')}</span>
                      <span className="expanded-stat-val">{day.uvMax}</span>
                    </div>

                    <div className="expanded-stat-item">
                      <span className="expanded-stat-lbl">Precipitation</span>
                      <span className="expanded-stat-val">{day.precipitationSum.toFixed(1)} mm</span>
                    </div>

                    <div className="expanded-stat-item" style={{ display: 'flex', flexDirection: 'row', gap: '8px', gridColumn: 'span 2' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Sunrise size={16} style={{ color: '#f59e0b' }} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span className="expanded-stat-lbl">{t('sunrise')}</span>
                          <span className="expanded-stat-val">{day.sunrise}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginLeft: '12px' }}>
                        <Sunset size={16} style={{ color: '#ec4899' }} />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span className="expanded-stat-lbl">{t('sunset')}</span>
                          <span className="expanded-stat-val">{day.sunset}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default ForecastCard;
