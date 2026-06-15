import React, { useState, useEffect, useRef } from 'react';
import { Search, Compass, Clock, Star } from 'lucide-react';
import { getCoordinates } from '../../utils/weatherApi';
import { useLanguage } from '../../context/LanguageContext';
import './SearchBar.css';

export const SearchBar = ({ onSearch, initialValue = '' }) => {
  const { t } = useLanguage();
  const [query, setQuery] = useState(initialValue);
  const [suggestions, setSuggestions] = useState([]);
  const [history, setHistory] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Load Search History on mount
  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('weathersphere_history') || '[]');
    setHistory(savedHistory);
  }, []);

  // Listen for clicks outside autocomplete dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Debounced API call for city suggestions
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const results = await getCoordinates(query);
        setSuggestions(results);
      } catch (err) {
        console.error('Error fetching geocoding results:', err);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  const selectLocation = (loc) => {
    const name = `${loc.name}, ${loc.admin1 ? loc.admin1 + ', ' : ''}${loc.country}`;
    onSearch(loc.latitude, loc.longitude, name);
    saveToHistory(name, loc.latitude, loc.longitude);
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
  };

  const saveToHistory = (name, lat, lon) => {
    const item = { name, lat, lon };
    const savedHistory = JSON.parse(localStorage.getItem('weathersphere_history') || '[]');
    // Filter duplicates
    const filtered = savedHistory.filter((h) => h.name !== name);
    const updated = [item, ...filtered].slice(0, 5); // Keep last 5
    localStorage.setItem('weathersphere_history', JSON.stringify(updated));
    setHistory(updated);
  };

  const handleGPSClick = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        onSearch(latitude, longitude, `GPS Location (${latitude.toFixed(2)}, ${longitude.toFixed(2)})`);
        saveToHistory(`GPS Location`, latitude, longitude);
      },
      (error) => {
        console.error('Error fetching GPS coordinates:', error);
        alert('Unable to retrieve your location. Please check browser permissions.');
      }
    );
  };

  const handleHistoryClick = (item) => {
    onSearch(item.lat, item.lon, item.name);
    // Move to front of history list
    saveToHistory(item.name, item.lat, item.lon);
  };

  return (
    <div className="search-wrapper" ref={dropdownRef}>
      <div className="search-input-container">
        <Search className="search-icon-left" size={20} />
        <input
          type="text"
          className="glass-input search-input-field"
          placeholder={t('searchPlaceholder')}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
        />
        <button className="gps-btn-inside" onClick={handleGPSClick} title={t('gpsBtn')}>
          <Compass size={20} />
        </button>
      </div>

      {/* Autocomplete Dropdown */}
      {showDropdown && suggestions.length > 0 && (
        <div className="suggestions-dropdown glass-panel fade-in">
          {suggestions.map((loc) => (
            <button
              key={`${loc.id}-${loc.latitude}`}
              className="suggestion-item"
              onClick={() => selectLocation(loc)}
            >
              <span>
                <strong>{loc.name}</strong>
                {loc.admin1 && `, ${loc.admin1}`}
              </span>
              <span className="suggestion-country">{loc.country}</span>
            </button>
          ))}
        </div>
      )}

      {/* Search History Badges */}
      {history.length > 0 && (
        <div className="search-metadata fade-in" style={{ marginTop: '12px' }}>
          <div className="metadata-row">
            <Clock size={14} className="metadata-label" style={{ marginRight: '4px' }} />
            <span className="metadata-label">{t('searchHistory')}:</span>
            {history.map((item, index) => (
              <button
                key={`${item.lat}-${index}`}
                className="history-pill"
                onClick={() => handleHistoryClick(item)}
              >
                {item.name.split(',')[0]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default SearchBar;
