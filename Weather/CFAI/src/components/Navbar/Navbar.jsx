import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Sun, Moon, Menu, X, Activity } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Navbar = () => {
  const { theme, toggleTheme } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Visualizer', path: '/visualizer' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Complexity', path: '/complexity' },
    { name: 'Learning', path: '/learning' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <NavLink to="/" className="logo-area" onClick={() => setMobileMenuOpen(false)}>
          <div className="logo-icon">
            <Activity size={22} strokeWidth={2.5} />
          </div>
          <span>AlgoAnalyzer<span style={{ fontWeight: 400 }}>Pro</span></span>
        </NavLink>

        {/* Desktop Links */}
        <div className="nav-links">
          {navItems.map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.name}
            </NavLink>
          ))}

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="btn btn-secondary"
            style={{ padding: '8px', borderRadius: '50%', minWidth: '40px', height: '40px' }}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="hamburger-btn">
          <button
            onClick={toggleTheme}
            className="btn btn-secondary"
            style={{ padding: '8px', borderRadius: '50%', minWidth: '36px', height: '36px' }}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ padding: '4px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-primary)' }}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
        {navItems.map(item => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            style={{ width: '100%', textAlign: 'center' }}
          >
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};
export default Navbar;
