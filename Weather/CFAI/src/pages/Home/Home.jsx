import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, LineChart, BookOpen, Layers, ShieldCheck, Zap, Activity } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Activity size={24} />,
      title: 'Real-Time Visualization',
      description: 'Watch Bubble Sort and Merge Sort execute step-by-step. Color-coded bars show comparisons, swaps, and merges.'
    },
    {
      icon: <Zap size={24} />,
      title: 'True CPU Benchmarks',
      description: 'Run actual high-precision performance tests on random, reversed, or sorted array configurations up to 5,000 items.'
    },
    {
      icon: <LineChart size={24} />,
      title: 'Performance Scaling Curves',
      description: 'Plot algorithmic scaling. Witness how time complexity theory manifests in real CPU execution logs.'
    },
    {
      icon: <BookOpen size={24} />,
      title: 'Educational Learning Center',
      description: 'Review tutorial articles, pros & cons, real-world use cases, and flip-card interview preparation questions.'
    },
    {
      icon: <Layers size={24} />,
      title: 'SaaS Glassmorphism Design',
      description: 'Experience a professional, responsive dashboard interface designed with premium dark and light layouts.'
    },
    {
      icon: <ShieldCheck size={24} />,
      title: 'CSV & Data Exporting',
      description: 'Download simulation results as CSV sheets, printable summaries, or review saved local session history.'
    }
  ];

  const stats = [
    { value: '50x+', label: 'Merge Sort Speedup' },
    { value: 'O(N log N)', label: 'Optimal Time Complexity' },
    { value: '100%', label: 'Frontend Client Processing' },
    { value: '7+', label: 'Analytical Views' }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '40px 24px' }}>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-badge animate-float">
          <Zap size={14} fill="currentColor" />
          <span>Interactive Sorting Benchmarks</span>
        </div>
        <h1>
          Analyze Sorting Performance in <span className="gradient-text">Real Time</span>
        </h1>
        <p>
          Algorithm Analyzer Pro is a professional benchmark visualizer. Compare Bubble Sort and Merge Sort execution, review CPU performance metrics, and plot complexity scaling curves.
        </p>
        <div className="hero-ctas">
          <button onClick={() => navigate('/visualizer')} className="btn btn-primary btn-glow" style={{ padding: '14px 28px', fontSize: '1.05rem' }}>
            <Play size={18} fill="currentColor" />
            Launch Visualizer
          </button>
          <button onClick={() => navigate('/dashboard')} className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1.05rem' }}>
            <LineChart size={18} />
            Performance Dashboard
          </button>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="glass-card stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
            <div className="stat-val">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Feature Section */}
      <section style={{ margin: '80px 0' }}>
        <div className="section-title-wrap">
          <h2 className="section-title">Core Application Features</h2>
          <p className="section-subtitle">High-fidelity tools designed to inspect, benchmark, and teach computer science concepts.</p>
        </div>
        
        <div className="features-grid">
          {features.map((feat, index) => (
            <div key={index} className="glass-card feature-card">
              <div className="feature-icon">
                {feat.icon}
              </div>
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Project CTA Callout */}
      <section className="glass-panel" style={{
        padding: '50px 40px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%)',
        border: '1px solid var(--card-border)',
        borderRadius: '20px',
        margin: '80px 0'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Ready to explore the algorithms?</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 24px', lineHeight: 1.6 }}>
          Start by generating random sequence configurations or inputting your own lists. Run simulations, inspect operation overheads, and master theoretical time and space complexities.
        </p>
        <button onClick={() => navigate('/learning')} className="btn btn-primary btn-glow" style={{ padding: '12px 24px' }}>
          <BookOpen size={16} />
          Explore Learning Center
        </button>
      </section>
    </div>
  );
};
export default Home;
