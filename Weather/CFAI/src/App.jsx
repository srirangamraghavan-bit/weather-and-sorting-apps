import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

// Pages
import Home from './pages/Home/Home';
import Visualizer from './pages/Visualizer/Visualizer';
import Dashboard from './pages/Dashboard/Dashboard';
import Complexity from './pages/Complexity/Complexity';
import Learning from './pages/Learning/Learning';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';

import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          {/* Header Navigation */}
          <Navbar />

          {/* Main Content Pane */}
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/visualizer" element={<Visualizer />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/complexity" element={<Complexity />} />
              <Route path="/learning" element={<Learning />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* Fallback redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          {/* Footer details */}
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
