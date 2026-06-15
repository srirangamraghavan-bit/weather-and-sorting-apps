import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Shuffle, Sparkles, Plus } from 'lucide-react';

export const Controls = ({
  arraySize,
  setArraySize,
  speed,
  setSpeed,
  isRunning,
  isPaused,
  onStart,
  onPauseResume,
  onReset,
  onGenerate,
  distribution,
  setDistribution,
  isParallel,
  setIsParallel,
  manualInput,
  setManualInput,
  onManualSubmit
}) => {
  const [manualInputVal, setManualInputVal] = useState('');
  const [inputError, setInputError] = useState('');

  const handleManualChange = (e) => {
    setManualInputVal(e.target.value);
    setInputError('');
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualInputVal.trim()) {
      setInputError('Please enter some numbers.');
      return;
    }

    const numbers = manualInputVal
      .split(',')
      .map(num => num.trim())
      .filter(num => num !== '')
      .map(Number);

    const hasInvalid = numbers.some(isNaN);
    if (hasInvalid) {
      setInputError('Please enter valid numbers separated by commas.');
      return;
    }

    if (numbers.length < 5) {
      setInputError('Please enter at least 5 numbers.');
      return;
    }

    if (numbers.length > 80) {
      setInputError('For clean visualization, please limit numbers to 80 items.');
      return;
    }

    const isOutOfRange = numbers.some(num => num < 5 || num > 500);
    if (isOutOfRange) {
      setInputError('Numbers should be between 5 and 500.');
      return;
    }

    setInputError('');
    onManualSubmit(numbers);
  };

  return (
    <div className="glass-panel control-panel" style={{ padding: '24px' }}>
      <h3 style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '12px', marginBottom: '8px', fontSize: '1.2rem' }}>
        Simulation Settings
      </h3>

      {/* Dataset Mode */}
      <div className="control-section">
        <label className="control-label">Visualization Mode</label>
        <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
          <button
            onClick={() => setIsParallel(false)}
            className={`btn ${!isParallel ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1, padding: '8px 12px', fontSize: '0.85rem' }}
            disabled={isRunning}
          >
            Single
          </button>
          <button
            onClick={() => setIsParallel(true)}
            className={`btn ${isParallel ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1, padding: '8px 12px', fontSize: '0.85rem' }}
            disabled={isRunning}
          >
            Compare Parallel
          </button>
        </div>
      </div>

      {/* Dataset Generation */}
      <div className="control-section">
        <label className="control-label">
          <span>Array Size (N)</span>
          <span className="badge badge-primary">{arraySize}</span>
        </label>
        <input
          type="range"
          min="10"
          max="100"
          step="1"
          value={arraySize}
          onChange={(e) => setArraySize(Number(e.target.value))}
          disabled={isRunning}
          style={{ width: '100%', accentColor: 'var(--primary)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>10 elements</span>
          <span>100 elements</span>
        </div>
      </div>

      <div className="control-section">
        <label className="control-label">Data Distribution</label>
        <select
          value={distribution}
          onChange={(e) => setDistribution(e.target.value)}
          className="form-input"
          disabled={isRunning}
        >
          <option value="random">Randomly Shuffled</option>
          <option value="sorted">Already Sorted</option>
          <option value="reversed">Reversed / Descending</option>
          <option value="nearly_sorted">Nearly Sorted (5% Swapped)</option>
        </select>
      </div>

      {/* Quick Generator Button */}
      <button
        onClick={onGenerate}
        className="btn btn-secondary btn-glow"
        disabled={isRunning}
        style={{ width: '100%' }}
      >
        <Shuffle size={16} />
        Generate Dataset
      </button>

      {/* Manual Sequence Entry */}
      <div className="control-section" style={{ paddingTop: '10px' }}>
        <label className="control-label" style={{ fontSize: '0.85rem' }}>Manual Sequence</label>
        <form onSubmit={handleManualSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. 80, 45, 120, 15, 60"
              value={manualInputVal}
              onChange={handleManualChange}
              disabled={isRunning}
              style={{ fontSize: '0.8rem', padding: '8px 12px' }}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isRunning}
              style={{ padding: '8px 12px' }}
              title="Apply manual values"
            >
              <Plus size={16} />
            </button>
          </div>
          {inputError && <span className="form-error" style={{ fontSize: '0.75rem' }}>{inputError}</span>}
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
            Enter 5-80 numbers (value: 5 to 500) separated by commas.
          </span>
        </form>
      </div>

      {/* Speed Controller */}
      <div className="control-section">
        <label className="control-label">
          <span>Animation Delay</span>
          <span className="badge badge-secondary">{speed} ms</span>
        </label>
        <input
          type="range"
          min="5"
          max="300"
          step="5"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--secondary)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>Fast (5ms)</span>
          <span>Slow (300ms)</span>
        </div>
      </div>

      {/* Execution Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
        {!isRunning ? (
          <button onClick={onStart} className="btn btn-primary btn-glow" style={{ width: '100%', padding: '12px' }}>
            <Play size={18} fill="currentColor" />
            Start Simulation
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
            <button onClick={onPauseResume} className="btn btn-secondary" style={{ flex: 1, padding: '12px' }}>
              {isPaused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button onClick={onReset} className="btn btn-outline" style={{ flex: 1, padding: '12px' }}>
              <RotateCcw size={18} />
              Reset
            </button>
          </div>
        )}
        {isRunning && (
          <button 
            onClick={onReset} 
            className="btn btn-outline" 
            style={{ width: '100%', border: '1px solid var(--danger)', color: 'var(--danger)', background: 'transparent' }}
          >
            Force Stop / Reset
          </button>
        )}
      </div>
    </div>
  );
};
export default Controls;
