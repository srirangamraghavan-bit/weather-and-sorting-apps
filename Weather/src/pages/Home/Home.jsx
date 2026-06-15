import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CloudSun, Compass, ShieldAlert, Navigation } from 'lucide-react';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import './Home.css';

export const Home = () => {
  const { t } = useLanguage();
  const { weatherBg, setWeatherBg } = useTheme();
  const navigate = useNavigate();

  // Reset to default sunny theme when mounting home page
  useEffect(() => {
    setWeatherBg('sunny-glow');
  }, [setWeatherBg]);

  const handleSearchResult = (lat, lon, name) => {
    navigate(`/dashboard?lat=${lat}&lon=${lon}&name=${encodeURIComponent(name)}`);
  };

  const handlePopularCity = (name, lat, lon) => {
    navigate(`/dashboard?lat=${lat}&lon=${lon}&name=${encodeURIComponent(name)}`);
  };

  return (
    <div className="home-container fade-in">
      <div className="hero-logo-large">
        <CloudSun size={80} />
      </div>

      <div className="hero-title-container">
        <h1 className="hero-main-title">{t('heroTitle')}</h1>
        <h2 className="hero-subtitle">{t('heroSubtitle')}</h2>
      </div>

      <p className="hero-description">
        {t('heroDesc')}
      </p>

      {/* Main Search Bar */}
      <div style={{ width: '100%' }}>
        <SearchBar onSearch={handleSearchResult} />
      </div>

      {/* Popular cities triggers */}
      <div className="popular-searches fade-in">
        <span className="popular-label">Popular Cities:</span>
        <button 
          className="history-pill" 
          onClick={() => handlePopularCity('Delhi, India', 28.61, 77.21)}
        >
          Delhi
        </button>
        <button 
          className="history-pill" 
          onClick={() => handlePopularCity('London, United Kingdom', 51.51, -0.13)}
        >
          London
        </button>
        <button 
          className="history-pill" 
          onClick={() => handlePopularCity('New York, United States', 40.71, -74.01)}
        >
          New York
        </button>
        <button 
          className="history-pill" 
          onClick={() => handlePopularCity('Tokyo, Japan', 35.68, 139.69)}
        >
          Tokyo
        </button>
      </div>

      {/* Call to Actions */}
      <div className="hero-actions">
        <Link to="/dashboard" className="glass-btn">
          <Navigation size={18} />
          <span>{t('getStarted')}</span>
        </Link>
        <Link to="/maps" className="glass-btn-secondary">
          <Compass size={18} />
          <span>{t('viewRadar')}</span>
        </Link>
      </div>

      {/* Dynamic Weather Background Preview Widget */}
      <div className="weather-sim-widget glass-card fade-in">
        <div className="sim-title">Live Weather Simulator (Preview Effects)</div>
        <div className="sim-btns">
          <button 
            className={`sim-btn ${weatherBg === 'sunny-glow' ? 'active' : ''}`}
            onClick={() => setWeatherBg('sunny-glow')}
          >
            Clear / Sun
          </button>
          <button 
            className={`sim-btn ${weatherBg === 'clouds-drift' ? 'active' : ''}`}
            onClick={() => setWeatherBg('clouds-drift')}
          >
            Partly Cloudy
          </button>
          <button 
            className={`sim-btn ${weatherBg === 'clouds-dark' ? 'active' : ''}`}
            onClick={() => setWeatherBg('clouds-dark')}
          >
            Overcast
          </button>
          <button 
            className={`sim-btn ${weatherBg === 'rain-fall-medium' ? 'active' : ''}`}
            onClick={() => setWeatherBg('rain-fall-medium')}
          >
            Rainy
          </button>
          <button 
            className={`sim-btn ${weatherBg === 'snow-fall' ? 'active' : ''}`}
            onClick={() => setWeatherBg('snow-fall')}
          >
            Snowy
          </button>
          <button 
            className={`sim-btn ${weatherBg === 'lightning-flash' ? 'active' : ''}`}
            onClick={() => setWeatherBg('lightning-flash')}
          >
            Severe Storm
          </button>
        </div>
      </div>
    </div>
  );
};
export default Home;
