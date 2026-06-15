import React from 'react';
import { 
  CloudSun, Cpu, Code, Globe, ShieldAlert, Sparkles, 
  MapPin, Send, Mail, User, BookOpen 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const About = () => {
  const { t } = useLanguage();

  return (
    <div className="fade-in" style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 className="section-title">{t('about')} WeatherSphere</h1>
      <p className="section-subtitle">Global Meteorological intelligence platform specifications</p>

      {/* Project Overview */}
      <div className="glass-card" style={{ textAlign: 'left', marginBottom: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CloudSun size={24} style={{ color: 'var(--primary)' }} />
          <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>Project Overview</h3>
        </div>
        <p style={{ color: 'var(--text-main)', fontSize: '0.98rem', lineHeight: '1.6' }}>
          WeatherSphere is a state-of-the-art meteorological intelligence platform designed to deliver premium, real-time satellite forecasts, analytical predictive graphs, and atmospheric tracking indicators. 
          Engineered using modern web frameworks, our platform relies on advanced geocoding systems to index locations and retrieve instant parameters for any coordinates globally.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
          Whether checking hyper-local ultraviolet exposures, indexing micro-climate variables in major cities, or tracking approaching storms on our vector-radar mapping deck, WeatherSphere provides high-fidelity forecasts.
        </p>
      </div>

      {/* Features & Technologies */}
      <div className="weather-grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', marginBottom: '32px' }}>
        {/* Features List */}
        <div className="glass-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={20} style={{ color: 'var(--accent)' }} />
            <h3 style={{ fontSize: '1.15rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>{t('features')}</h3>
          </div>
          <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span><strong>Keyless Satellite Integration:</strong> Connects to open API indices for reliable uptime.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span><strong>Interactive Vector Maps:</strong> Displays global temperature heatmaps, rainfall overlays, and gale indicators.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span><strong>Chart.js Predictive Analytics:</strong> Maps weekly temperature curves and ultraviolet indices.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>✓</span>
              <span><strong>Atmospheric AQI Mapping:</strong> Delivers detailed PM2.5, PM10, ozone, and CO index breakdowns.</span>
            </li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="glass-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Cpu size={20} style={{ color: 'var(--color-wind)' }} />
            <h3 style={{ fontSize: '1.15rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>{t('techStack')}</h3>
          </div>
          <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Code size={14} style={{ color: 'var(--primary)' }} />
              <span><strong>React JS:</strong> Declarative state-driven UI engine.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Code size={14} style={{ color: 'var(--primary)' }} />
              <span><strong>React Router DOM:</strong> Synchronized navigation routing.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Code size={14} style={{ color: 'var(--primary)' }} />
              <span><strong>Chart.js:</strong> Dynamic HTML5-based data charts.</span>
            </li>
            <li style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <Code size={14} style={{ color: 'var(--primary)' }} />
              <span><strong>Leaflet & MapBox Tiles:</strong> Lightweight GIS mapping.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Developer Information */}
      <div className="glass-card" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <User size={24} style={{ color: 'var(--color-uv)' }} />
          <h3 style={{ fontSize: '1.3rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>{t('developerInfo')}</h3>
        </div>
        
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Mock Avatar */}
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 800,
            fontSize: '1.5rem',
            fontFamily: 'var(--font-heading)'
          }}>
            S
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)' }}>Sudhanva</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600 }}>Senior Meteorological Systems Architect</span>
            
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={12} /> Bangalore, India
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Mail size={12} /> siddu27srirangam@gmail.com
              </span>
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', borderTop: '1px solid var(--card-border)', paddingTop: '16px', marginTop: '8px' }}>
          Specializing in microservice meteorological systems, satellite geocoding engines, and spatial radar visualizers. Our mission is to make advanced planetary metrics accessible to all.
        </p>
      </div>
    </div>
  );
};
export default About;
