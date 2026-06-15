import React from 'react';
import { NavLink } from 'react-router-dom';
import { Code2, Heart, Award, ArrowUpRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', fontWeight: 800 }}>
            <div style={{
              width: '32px',
              height: '32px',
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
              borderRadius: '8px',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem'
            }}>
              <Code2 size={16} />
            </div>
            <span>AlgoAnalyzer<span style={{ fontWeight: 400 }}>Pro</span></span>
          </div>
          <p>
            An interactive SaaS-style algorithm benchmarking and execution dashboard built to demystify sorting algorithm mechanics and time-complexity scaling curves in real time.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ padding: '8px', borderRadius: '50%', width: '36px', height: '36px' }}>
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-links-col">
          <h4>Navigation</h4>
          <div className="footer-links">
            <NavLink to="/" className="footer-link">Home</NavLink>
            <NavLink to="/visualizer" className="footer-link">Algorithm Visualizer</NavLink>
            <NavLink to="/dashboard" className="footer-link">Performance Dashboard</NavLink>
            <NavLink to="/complexity" className="footer-link">Complexity Analysis</NavLink>
            <NavLink to="/learning" className="footer-link">Learning Center</NavLink>
          </div>
        </div>

        <div className="footer-links-col">
          <h4>Technologies Used</h4>
          <div className="footer-links">
            <span className="footer-link" style={{ cursor: 'default' }}>React.js v19</span>
            <span className="footer-link" style={{ cursor: 'default' }}>CSS3 Glassmorphism</span>
            <span className="footer-link" style={{ cursor: 'default' }}>Recharts SVG Engine</span>
            <span className="footer-link" style={{ cursor: 'default' }}>Lucide Developer Icons</span>
            <span className="footer-link" style={{ cursor: 'default' }}>HTML5 Canvas/Flexbox</span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          Made with <Heart size={14} fill="var(--accent-pink)" color="var(--accent-pink)" /> for University Portfolio Submission.
        </p>
        <p>&copy; {new Date().getFullYear()} Algorithm Analyzer Pro. All rights reserved.</p>
      </div>
    </footer>
  );
};
export default Footer;
