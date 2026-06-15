import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Dashboard from './pages/Dashboard/Dashboard';
import Forecast from './pages/Forecast/Forecast';
import Maps from './pages/Maps/Maps';
import TopCities from './pages/TopCities/TopCities';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import './App.css';

// Subcomponent to render dynamic animated weather backgrounds based on active conditions
const WeatherBackground = () => {
  const { weatherBg } = useTheme();

  const renderParticles = () => {
    // Rain particles
    if (weatherBg.includes('rain') || weatherBg.includes('storm')) {
      const dropCount = weatherBg.includes('heavy') || weatherBg.includes('storm') ? 60 : 30;
      return Array.from({ length: dropCount }).map((_, idx) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 1.5;
        const duration = 0.8 + Math.random() * 0.6;
        return (
          <div 
            key={`rain-${idx}`} 
            className="rain-drop" 
            style={{ 
              left: `${left}%`, 
              animationDelay: `${delay}s`, 
              animationDuration: `${duration}s` 
            }} 
          />
        );
      });
    }

    // Snow particles
    if (weatherBg.includes('snow')) {
      const flakeCount = weatherBg.includes('heavy') ? 60 : 30;
      return Array.from({ length: flakeCount }).map((_, idx) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = 3 + Math.random() * 3;
        const size = 2 + Math.random() * 6;
        return (
          <div 
            key={`snow-${idx}`} 
            className="snow-flake" 
            style={{ 
              left: `${left}%`, 
              animationDelay: `${delay}s`, 
              animationDuration: `${duration}s`,
              width: `${size}px`,
              height: `${size}px`
            }} 
          />
        );
      });
    }

    // Clouds drifting particles
    if (weatherBg.includes('cloud') || weatherBg.includes('fog')) {
      const cloudCount = 6;
      return Array.from({ length: cloudCount }).map((_, idx) => {
        const top = 10 + Math.random() * 60;
        const delay = idx * -6; // Stagger initial starts
        const duration = 40 + Math.random() * 30;
        const width = 150 + Math.random() * 250;
        const height = 60 + Math.random() * 80;
        const opacity = 0.05 + Math.random() * 0.1;
        return (
          <div 
            key={`cloud-${idx}`} 
            className="cloud-particle" 
            style={{ 
              top: `${top}%`, 
              animationDelay: `${delay}s`, 
              animationDuration: `${duration}s`,
              width: `${width}px`,
              height: `${height}px`,
              opacity: opacity
            }} 
          />
        );
      });
    }

    // Sunny glow
    if (weatherBg.includes('sunny') || weatherBg.includes('glow')) {
      return <div className="weather-effect sunny-bg-effect" />;
    }

    // Night theme stars
    if (weatherBg.includes('night')) {
      return <div className="weather-effect night-bg-effect" />;
    }

    return null;
  };

  return (
    <div className="weather-bg-container">
      {/* Background base visual effect wrapper */}
      <div className={`weather-effect ${weatherBg}-effect`}>
        {renderParticles()}
      </div>
    </div>
  );
};

// Main App Inner Router shell
const AppContent = () => {
  return (
    <div className="app-container">
      {/* Dynamic Weather Particle Background Container */}
      <WeatherBackground />

      {/* Floating Header Navbar */}
      <Navbar />

      {/* Primary Page Router Content Wrapper */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/forecast" element={<Forecast />} />
          <Route path="/maps" element={<Maps />} />
          <Route path="/top-cities" element={<TopCities />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Glassmorphic Footer */}
      <Footer />
    </div>
  );
};

export const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
