import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Sun, Moon, CloudSun, Heart, Menu, X, Globe, Star } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import './Navbar.css';

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const location = useLocation();
  const favRef = useRef(null);

  // Load favorites when dropdown opens
  useEffect(() => {
    if (isFavOpen) {
      const saved = JSON.parse(localStorage.getItem('weathersphere_favorites') || '[]');
      setFavorites(saved);
    }
  }, [isFavOpen]);

  // Close dropdowns on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsFavOpen(false);
  }, [location]);

  // Click outside listener for favorites
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (favRef.current && !favRef.current.contains(e.target)) {
        setIsFavOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLangChange = (e) => {
    setLanguage(e.target.value);
  };

  return (
    <>
      <nav className="navbar glass-panel">
        <Link to="/" className="nav-brand">
          <CloudSun className="brand-icon" size={28} />
          <span>WeatherSphere</span>
        </Link>

        {/* Desktop Links */}
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            {t('home')}
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('dashboard')}
          </NavLink>
          <NavLink to="/forecast" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('forecast')}
          </NavLink>
          <NavLink to="/maps" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('maps')}
          </NavLink>
          <NavLink to="/top-cities" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('topCities')}
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('about')}
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('contact')}
          </NavLink>
        </div>

        {/* Controls */}
        <div className="nav-controls">
          {/* Language Selector */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Globe size={16} className="text-muted" />
            <select className="lang-select" value={language} onChange={handleLangChange}>
              <option value="en">EN</option>
              <option value="es">ES</option>
              <option value="fr">FR</option>
              <option value="de">DE</option>
              <option value="hi">HI</option>
              <option value="ja">JA</option>
            </select>
          </div>

          {/* Favorites Dropdown Toggle */}
          <div className="fav-dropdown-container" ref={favRef}>
            <button 
              className="control-btn" 
              onClick={() => setIsFavOpen(!isFavOpen)}
              title={t('favorites')}
            >
              <Star size={18} fill={isFavOpen ? 'currentColor' : 'none'} />
            </button>
            
            {isFavOpen && (
              <div className="fav-dropdown glass-panel fade-in">
                <div className="fav-dropdown-title">{t('favorites')}</div>
                {favorites.length === 0 ? (
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', padding: '8px 0' }}>
                    {t('noFavorites')}
                  </div>
                ) : (
                  favorites.map((fav) => (
                    <Link 
                      key={`${fav.lat}-${fav.lon}`}
                      to={`/dashboard?lat=${fav.lat}&lon=${fav.lon}&name=${encodeURIComponent(fav.name)}`}
                      className="fav-item"
                    >
                      <span>{fav.name}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>
                        {fav.temp ? `${Math.round(fav.temp)}°C` : 'View'}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button className="control-btn" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile Menu Toggle */}
          <button className="control-btn mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Links Overlay */}
      {isMobileMenuOpen && (
        <div className="navbar-mobile-overlay glass-panel fade-in">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            {t('home')}
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('dashboard')}
          </NavLink>
          <NavLink to="/forecast" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('forecast')}
          </NavLink>
          <NavLink to="/maps" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('maps')}
          </NavLink>
          <NavLink to="/top-cities" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('topCities')}
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('about')}
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {t('contact')}
          </NavLink>
        </div>
      )}
    </>
  );
};
export default Navbar;
