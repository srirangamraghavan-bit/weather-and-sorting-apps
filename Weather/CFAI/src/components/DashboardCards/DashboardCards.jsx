import React from 'react';
import { Activity, Clock, Layers, ShieldCheck, ArrowRightLeft } from 'lucide-react';

export const DashboardCards = ({ 
  algoName = 'bubble', 
  arraySize = 0, 
  executionTime = 0, 
  comparisons = 0, 
  swaps = 0, 
  isParallel = false,
  metrics2 = null // for parallel comparison (merge sort)
}) => {
  const getAlgoDetails = (name) => {
    if (name.toLowerCase() === 'bubble') {
      return {
        label: 'Bubble Sort',
        timeComp: 'O(N²)',
        spaceComp: 'O(1)',
        efficiency: 'Low (Quadratic)'
      };
    } else {
      return {
        label: 'Merge Sort',
        timeComp: 'O(N log N)',
        spaceComp: 'O(N)',
        efficiency: 'High (Log-Linear)'
      };
    }
  };

  const details1 = getAlgoDetails(algoName);

  if (isParallel && metrics2) {
    const details2 = getAlgoDetails('merge');
    return (
      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {/* Bubble Sort Summary Card */}
        <div className="glass-panel metric-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="metric-icon purple">
              <Activity size={18} />
            </div>
            <h4 style={{ margin: 0 }}>Bubble Sort</h4>
          </div>
          <div style={{ width: '100%', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Exec Time:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{executionTime > 0 ? `${executionTime.toFixed(2)} ms` : '—'}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Comparisons:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{comparisons.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Swaps:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{swaps.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Complexity:</span>
              <span className="badge badge-danger" style={{ fontSize: '0.7rem' }}>{details1.timeComp}</span>
            </div>
          </div>
        </div>

        {/* Merge Sort Summary Card */}
        <div className="glass-panel metric-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="metric-icon cyan">
              <Activity size={18} />
            </div>
            <h4 style={{ margin: 0 }}>Merge Sort</h4>
          </div>
          <div style={{ width: '100%', marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Exec Time:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{metrics2.executionTime > 0 ? `${metrics2.executionTime.toFixed(2)} ms` : '—'}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Comparisons:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{metrics2.comparisons.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Array Writes:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{metrics2.swaps.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Complexity:</span>
              <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>{details2.timeComp}</span>
            </div>
          </div>
        </div>

        {/* Ratio speedup Card */}
        <div className="glass-panel metric-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', justifyContent: 'center' }}>
          <h4 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Performance Scaling Analysis</h4>
          <p style={{ margin: '8px 0', fontSize: '1.25rem', fontWeight: 'bold' }}>
            {executionTime > 0 && metrics2.executionTime > 0 ? (
              <span>Merge is <span style={{ color: 'var(--success)' }}>{(executionTime / metrics2.executionTime).toFixed(1)}x</span> faster</span>
            ) : (
              <span>Awaiting Simulation...</span>
            )}
          </p>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Comparing log-linear O(N log N) scaling against quadratic O(N²) scaling at size N = {arraySize}.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="metrics-grid">
      {/* Card 1: Active Algorithm */}
      <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
        <div className="metric-icon purple">
          <Activity size={20} />
        </div>
        <div className="metric-info">
          <h4>Algorithm</h4>
          <p>{details1.label}</p>
          <span>Size N = {arraySize}</span>
        </div>
      </div>

      {/* Card 2: Execution Time */}
      <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
        <div className="metric-icon cyan">
          <Clock size={20} />
        </div>
        <div className="metric-info">
          <h4>Execution Time</h4>
          <p>{executionTime > 0 ? `${executionTime.toFixed(3)} ms` : '0.00 ms'}</p>
          <span>Real CPU benchmark time</span>
        </div>
      </div>

      {/* Card 3: Operations Details */}
      <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
        <div className="metric-icon pink">
          <ArrowRightLeft size={20} />
        </div>
        <div className="metric-info">
          <h4>Operations</h4>
          <p style={{ fontSize: '1.15rem' }}>{comparisons.toLocaleString()} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>comps</span></p>
          <span>{swaps.toLocaleString()} {algoName === 'bubble' ? 'swaps' : 'writes'}</span>
        </div>
      </div>

      {/* Card 4: Complexity Theory */}
      <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
        <div className="metric-icon orange">
          <Layers size={20} />
        </div>
        <div className="metric-info">
          <h4>Complexity</h4>
          <p style={{ fontSize: '1.15rem' }}>Time: <span style={{ color: algoName === 'bubble' ? 'var(--danger)' : 'var(--success)' }}>{details1.timeComp}</span></p>
          <span>Space: {details1.spaceComp}</span>
        </div>
      </div>
    </div>
  );
};
export default DashboardCards;
