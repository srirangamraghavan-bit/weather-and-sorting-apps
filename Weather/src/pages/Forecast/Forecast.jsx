import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ShieldAlert, TrendingUp } from 'lucide-react';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { ForecastCard } from '../../components/ForecastCard/ForecastCard';
import { Charts } from '../../components/Charts/Charts';
import { getFullWeatherReport } from '../../utils/weatherApi';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';

export const Forecast = () => {
  const { t } = useLanguage();
  const { setWeatherBg } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);

  const latParam = searchParams.get('lat');
  const lonParam = searchParams.get('lon');
  const nameParam = searchParams.get('name');

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        let lat = latParam ? parseFloat(latParam) : null;
        let lon = lonParam ? parseFloat(lonParam) : null;
        let name = nameParam ? decodeURIComponent(nameParam) : null;

        // GPS Fallback
        if (!lat || !lon) {
          if (navigator.geolocation) {
            const position = await new Promise((resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
            }).catch(() => null);

            if (position) {
              lat = position.coords.latitude;
              lon = position.coords.longitude;
              name = `My Location`;
            }
          }
        }

        // Default
        if (!lat || !lon) {
          lat = 28.61;
          lon = 77.21;
          name = 'Delhi, India';
        }

        const data = await getFullWeatherReport(lat, lon, name);
        setReport(data);

        // Update animated background
        if (data.condition && data.condition.animation) {
          setWeatherBg(data.condition.animation);
        }
      } catch (err) {
        console.error('Forecast load error:', err);
        setError(t('errorGeneric'));
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [latParam, lonParam, nameParam, setWeatherBg, t]);

  const handleSearch = (lat, lon, name) => {
    setSearchParams({ lat: lat.toString(), lon: lon.toString(), name });
  };

  return (
    <div className="fade-in" style={{ width: '100%' }}>
      <h1 className="section-title">{t('forecast')}</h1>
      <p className="section-subtitle">Advanced 7-day predictive meteorology analytics</p>

      {/* Search selector */}
      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>{t('loading')}</p>
        </div>
      ) : error ? (
        <div className="error-panel">
          <ShieldAlert size={40} />
          <span className="error-title">{error}</span>
          <button className="glass-btn" onClick={() => window.location.reload()}>Try Again</button>
        </div>
      ) : (
        <div className="dashboard-grid fade-in">
          {/* Left Column: Forecast sliders and collapsible daily cards */}
          <div className="glass-card">
            <ForecastCard hourly={report.hourlyForecast} daily={report.dailyForecast} />
          </div>

          {/* Right Column: Trend Charts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{ flexGrow: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <TrendingUp size={18} style={{ color: 'var(--primary)' }} />
                <span style={{ fontWeight: 700, fontFamily: 'var(--font-heading)' }}>Meteorological Trends</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                Visual analytics mapping maximum temperature fluctuations, forecasted precipitation depth, and maximum daily UV index tracking.
              </p>
              <Charts report={report} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Forecast;
