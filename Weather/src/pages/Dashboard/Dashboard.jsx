import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Star, ShieldAlert, GitCompare, CloudSun, Loader } from 'lucide-react';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { WeatherCard } from '../../components/WeatherCard/WeatherCard';
import { getFullWeatherReport, getWeatherData } from '../../utils/weatherApi';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import './Dashboard.css';

// Popular locations mapping for quick comparative options
const PRESET_CITIES = [
  { name: 'Delhi', lat: 28.61, lon: 77.21 },
  { name: 'London', lat: 51.51, lon: -0.13 },
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Paris', lat: 48.85, lon: 2.35 },
  { name: 'Sydney', lat: -33.86, lon: 151.20 },
  { name: 'Singapore', lat: 1.35, lon: 103.82 }
];

export const Dashboard = () => {
  const { t } = useLanguage();
  const { setWeatherBg } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [report, setReport] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Comparison State
  const [compCityA, setCompCityA] = useState('');
  const [compCityB, setCompCityB] = useState('');
  const [compDataA, setCompDataA] = useState(null);
  const [compDataB, setCompDataB] = useState(null);
  const [loadingComp, setLoadingComp] = useState(false);

  // Load query params or fallback
  const latParam = searchParams.get('lat');
  const lonParam = searchParams.get('lon');
  const nameParam = searchParams.get('name');

  useEffect(() => {
    // Refresh sidebar favorites
    const saved = JSON.parse(localStorage.getItem('weathersphere_favorites') || '[]');
    setFavorites(saved);
  }, [report]);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        let lat = latParam ? parseFloat(latParam) : null;
        let lon = lonParam ? parseFloat(lonParam) : null;
        let name = nameParam ? decodeURIComponent(nameParam) : null;

        // GPS Fallback if no params
        if (!lat || !lon) {
          if (navigator.geolocation) {
            // We request GPS coordinates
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

        // Ultimate defaults if GPS fails
        if (!lat || !lon) {
          lat = 28.61; // Delhi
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
        console.error('Dashboard load error:', err);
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

  // Perform city weather comparison lookup
  const handleCompare = async () => {
    if (!compCityA || !compCityB) return;
    setLoadingComp(true);
    try {
      const cityA = PRESET_CITIES.find(c => c.name === compCityA) || favorites.find(f => f.name.includes(compCityA));
      const cityB = PRESET_CITIES.find(c => c.name === compCityB) || favorites.find(f => f.name.includes(compCityB));

      if (!cityA || !cityB) return;

      const [dataA, dataB] = await Promise.all([
        getWeatherData(cityA.lat, cityA.lon),
        getWeatherData(cityB.lat, cityB.lon)
      ]);

      setCompDataA({
        name: cityA.name,
        temp: dataA.current.temperature_2m,
        humidity: dataA.current.relative_humidity_2m,
        wind: dataA.current.wind_speed_10m,
        uv: dataA.daily.uv_index_max[0]
      });

      setCompDataB({
        name: cityB.name,
        temp: dataB.current.temperature_2m,
        humidity: dataB.current.relative_humidity_2m,
        wind: dataB.current.wind_speed_10m,
        uv: dataB.daily.uv_index_max[0]
      });
    } catch (err) {
      console.error('Comparison error:', err);
    } finally {
      setLoadingComp(false);
    }
  };

  return (
    <div className="fade-in" style={{ width: '100%' }}>
      <h1 className="section-title">{t('dashboard')}</h1>
      <p className="section-subtitle">Real-time global meteorological data intelligence</p>

      {/* City Search Selector */}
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
          {/* Main Weather Card */}
          <div>
            <div className="glass-card">
              <WeatherCard report={report} />
            </div>
          </div>

          {/* Sidebar Widgets */}
          <div className="dashboard-sidebar">
            {/* Favorites Widget */}
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <Star size={18} fill="#eab308" className="text-temp" style={{ color: '#eab308' }} />
                <h3 className="section-title" style={{ fontSize: '1.1rem', margin: 0, fontFamily: 'var(--font-heading)' }}>
                  {t('favorites')}
                </h3>
              </div>

              {favorites.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {t('noFavorites')}
                </p>
              ) : (
                <div className="sidebar-favorites-list">
                  {favorites.map((fav) => (
                    <Link
                      key={`${fav.lat}-${fav.lon}`}
                      to={`/dashboard?lat=${fav.lat}&lon=${fav.lon}&name=${encodeURIComponent(fav.name)}`}
                      className="fav-sidebar-item"
                    >
                      <span className="fav-sidebar-name">{fav.name.split(',')[0]}</span>
                      <span className="fav-sidebar-temp">{Math.round(fav.temp)}°C</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Compare Widget */}
            <div className="glass-card comparison-container">
              <div className="comparison-header">
                <GitCompare size={18} style={{ color: 'var(--primary)' }} />
                <span>{t('compareCities')}</span>
              </div>

              <div className="comparison-selectors">
                <select 
                  className="compare-dropdown" 
                  value={compCityA} 
                  onChange={(e) => setCompCityA(e.target.value)}
                >
                  <option value="">{t('selectCity')} 1</option>
                  {PRESET_CITIES.map(c => <option key={`presetA-${c.name}`} value={c.name}>{c.name}</option>)}
                  {favorites.map(f => <option key={`favA-${f.name}`} value={f.name.split(',')[0]}>{f.name.split(',')[0]} (Fav)</option>)}
                </select>

                <select 
                  className="compare-dropdown" 
                  value={compCityB} 
                  onChange={(e) => setCompCityB(e.target.value)}
                >
                  <option value="">{t('selectCity')} 2</option>
                  {PRESET_CITIES.map(c => <option key={`presetB-${c.name}`} value={c.name}>{c.name}</option>)}
                  {favorites.map(f => <option key={`favB-${f.name}`} value={f.name.split(',')[0]}>{f.name.split(',')[0]} (Fav)</option>)}
                </select>
              </div>

              <button 
                className="glass-btn" 
                style={{ width: '100%', padding: '10px' }} 
                onClick={handleCompare}
                disabled={loadingComp || !compCityA || !compCityB}
              >
                {loadingComp ? 'Loading...' : t('compare')}
              </button>

              {/* Side-by-side comparison tables */}
              {compDataA && compDataB && (
                <div className="comparison-results-grid fade-in">
                  <div className="comparison-col-card">
                    <span className="comparison-city-name">{compDataA.name.split(',')[0]}</span>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">Temp</span>
                      <span className="comparison-stat-val">{Math.round(compDataA.temp)}°C</span>
                    </div>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">Humidity</span>
                      <span className="comparison-stat-val">{compDataA.humidity}%</span>
                    </div>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">Wind</span>
                      <span className="comparison-stat-val">{Math.round(compDataA.wind)} km/h</span>
                    </div>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">UV</span>
                      <span className="comparison-stat-val">{compDataA.uv}</span>
                    </div>
                  </div>

                  <div className="comparison-col-card">
                    <span className="comparison-city-name">{compDataB.name.split(',')[0]}</span>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">Temp</span>
                      <span className="comparison-stat-val">{Math.round(compDataB.temp)}°C</span>
                    </div>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">Humidity</span>
                      <span className="comparison-stat-val">{compDataB.humidity}%</span>
                    </div>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">Wind</span>
                      <span className="comparison-stat-val">{Math.round(compDataB.wind)} km/h</span>
                    </div>
                    <div className="comparison-stat-row">
                      <span className="comparison-stat-lbl">UV</span>
                      <span className="comparison-stat-val">{compDataB.uv}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Dashboard;
