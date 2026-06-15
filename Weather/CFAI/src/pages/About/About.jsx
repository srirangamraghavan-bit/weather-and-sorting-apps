import React from 'react';
import { Award, Code2, Users, Calendar, BookOpen, Star } from 'lucide-react';

export const About = () => {
  return (
    <div className="container animate-fade-in" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>About Project</h1>
        <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
          Explore the project background, technical goals, and developer portfolio details.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr', gap: '32px' }} className="contact-layout">
        {/* Project Context */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code2 size={20} color="var(--primary)" /> Project Background & Goals
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              <strong>Algorithm Analyzer Pro</strong> was designed to serve as a comprehensive, interactive frontend dashboard demonstrating the differences between sorting algorithms. By rendering the comparison passes of Bubble Sort and Merge Sort side-by-side in real time, it provides students and developers with a visual cognitive model of time complexity theory.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              While the visualization loops are throttled to let humans observe swaps and writes, the application executes a separate, parallel CPU benchmark test suite in the background. This dual-mode approach captures the authentic differences in execution times (measured down to fractions of a millisecond) to prove that Big O limits aren't just academic concepts, but real bottlenecks in hardware.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Whether you are generating randomly shuffled integers, importing custom numeric sequences, or inspecting performance curves on N-scaling lines, this project is fully client-side and processes all computations within the browser for instantaneous feedback.
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Star size={20} color="var(--secondary)" /> Key Learning Outcomes
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>1. Visual Analysis</strong>
                <span>Directly see how O(N²) quadratic loops compare to O(N log N) tree-splitting divisions in active frames.</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>2. Benchmarking</strong>
                <span>Learn how to measure performance timers using the browser's high-precision `performance.now()` APIs.</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>3. Big O Mapping</strong>
                <span>Plot mathematical log lines and bar operations graphs to see how memory space requirements scale.</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>4. Responsive UI</strong>
                <span>Examine layouts styled with CSS glassmorphism, fluid flex containers, and responsive columns.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Developer card / Submission Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Submission card */}
          <div className="glass-card" style={{ padding: '32px', border: '1px solid var(--primary-glow)', background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.02) 0%, rgba(6, 182, 212, 0.02) 100%)' }}>
            <div className="feature-icon" style={{ background: 'rgba(168, 85, 247, 0.15)', color: 'var(--primary)' }}>
              <Award size={24} />
            </div>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '4px' }}>Portfolio Submission</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>University Grading Portfolio Project</span>
            
            <div style={{ borderTop: '1px solid var(--card-border)', marginTop: '20px', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Course:</span>
                <strong>Data Structures & Algorithms</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Submission:</span>
                <strong>Final Term Lab Project</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Instructor:</span>
                <strong>Dept. of Computer Science</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Architecture:</span>
                <strong>Single-Page Application</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Build Version:</span>
                <span className="badge badge-success">v1.2.0-Prod</span>
              </div>
            </div>
          </div>

          {/* Technical Specs Card */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={16} /> Stack Specifications
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="badge badge-primary">React 19</span>
              <span className="badge badge-secondary">Vite Scaffolder</span>
              <span className="badge badge-success">Recharts SVG</span>
              <span className="badge badge-warning">ES6 JavaScript</span>
              <span className="badge badge-danger">CSS3 Variables</span>
              <span className="badge badge-primary">React Router v6</span>
              <span className="badge badge-secondary">LocalStorage Logs</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '16px', lineHeight: 1.4 }}>
              *No backend services required. Entire app structures compile cleanly into optimized static HTML, CSS, and JS web asset payloads.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
