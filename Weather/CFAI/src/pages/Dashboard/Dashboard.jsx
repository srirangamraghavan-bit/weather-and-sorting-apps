import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Charts } from '../../components/Charts/Charts';
import { benchmarkSort } from '../../utils/sortingAlgorithms';
import { 
  Play, 
  Trash2, 
  Download, 
  Printer, 
  LineChart, 
  TrendingUp, 
  Database, 
  Clock, 
  Cpu, 
  BarChart4, 
  ArrowRightLeft,
  Award
} from 'lucide-react';

export const Dashboard = () => {
  const { history, clearHistory, getStats, addNotification } = useApp();
  
  // Custom benchmark runner states
  const [benchSize, setBenchSize] = useState(1000);
  const [benchDist, setBenchDist] = useState('random');
  const [isBenchmarking, setIsBenchmarking] = useState(false);
  const [currentRunMetrics, setCurrentRunMetrics] = useState(null);

  // Scaling curve state
  const [scalingData, setScalingData] = useState(() => {
    const saved = localStorage.getItem('scaling_data');
    return saved ? JSON.parse(saved) : [];
  });

  // Keep scaling data persistent
  useEffect(() => {
    if (scalingData.length > 0) {
      localStorage.setItem('scaling_data', JSON.stringify(scalingData));
    }
  }, [scalingData]);

  // Run a single quick benchmark on the dashboard
  const handleQuickBenchmark = (e) => {
    e.preventDefault();
    setIsBenchmarking(true);
    addNotification('Running CPU sorting benchmark...', 'info');

    // Wrap in setTimeout to let loader render
    setTimeout(() => {
      const bubble = benchmarkSort('bubble', benchSize, benchDist);
      const merge = benchmarkSort('merge', benchSize, benchDist);
      
      setCurrentRunMetrics({
        size: benchSize,
        dist: benchDist,
        bubble,
        merge
      });

      setIsBenchmarking(false);
      addNotification('Benchmark complete!', 'success');
    }, 100);
  };

  // Run the full complexity scaling test [100, 250, 500, 1000, 2000, 3000]
  const handleRunScalingTest = () => {
    setIsBenchmarking(true);
    addNotification('Generating scaling curve data...', 'info');

    setTimeout(() => {
      const sizes = [100, 250, 500, 1000, 2000, 3000];
      const curve = sizes.map(size => {
        const bubble = benchmarkSort('bubble', size, 'random');
        const merge = benchmarkSort('merge', size, 'random');
        return {
          size,
          bubble: bubble.timeMs,
          merge: merge.timeMs
        };
      });

      setScalingData(curve);
      setIsBenchmarking(false);
      addNotification('Complexity scaling data generated!', 'success');
    }, 100);
  };

  // Export results to CSV
  const handleExportCSV = () => {
    if (history.length === 0) {
      addNotification('No history logs to export.', 'warning');
      return;
    }

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'ID,Timestamp,Mode,Array Size,Distribution,Algorithm,Time (ms),Comparisons,Swaps,Memory (KB),Efficiency Score\n';

    history.forEach(run => {
      if (run.mode === 'parallel') {
        // Log bubble row
        csvContent += `${run.id}_bubble,${run.timestamp},parallel,${run.arraySize},${run.distribution},Bubble Sort,${run.bubbleTime},${run.bubbleComparisons},${run.bubbleSwaps},${run.bubbleMemory},${run.bubbleScore}\n`;
        // Log merge row
        csvContent += `${run.id}_merge,${run.timestamp},parallel,${run.arraySize},${run.distribution},Merge Sort,${run.mergeTime},${run.mergeComparisons},${run.mergeSwaps},${run.mergeMemory},${run.mergeScore}\n`;
      } else {
        csvContent += `${run.id},${run.timestamp},single,${run.arraySize},${run.distribution},${run.algorithm === 'bubble' ? 'Bubble Sort' : 'Merge Sort'},${run.executionTime},${run.comparisons},${run.swaps},${run.memoryKb},${run.score}\n`;
      }
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `algorithm_analyzer_benchmarks_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addNotification('History exported as CSV.', 'success');
  };

  // PDF Printing trigger
  const handlePrintPDF = () => {
    window.print();
  };

  // Aggregate user statistics
  const stats = getStats();

  // Create Bar data from current run or fallback to default
  const getBarChartData = () => {
    if (currentRunMetrics) {
      return [
        { name: 'Bubble Sort', Comparisons: currentRunMetrics.bubble.comparisons, 'Swaps/Writes': currentRunMetrics.bubble.swaps },
        { name: 'Merge Sort', Comparisons: currentRunMetrics.merge.comparisons, 'Swaps/Writes': currentRunMetrics.merge.swaps }
      ];
    }
    // Try to get latest history element
    const latestParallel = history.find(h => h.mode === 'parallel');
    if (latestParallel) {
      return [
        { name: 'Bubble Sort', Comparisons: latestParallel.bubbleComparisons, 'Swaps/Writes': latestParallel.bubbleSwaps },
        { name: 'Merge Sort', Comparisons: latestParallel.mergeComparisons, 'Swaps/Writes': latestParallel.mergeSwaps }
      ];
    }
    return [];
  };

  const getPieChartData = () => {
    if (currentRunMetrics) {
      const totalTime = currentRunMetrics.bubble.timeMs + currentRunMetrics.merge.timeMs;
      if (totalTime === 0) return [{ name: 'Bubble Sort', value: 50 }, { name: 'Merge Sort', value: 50 }];
      const bubblePerc = Math.round((currentRunMetrics.bubble.timeMs / totalTime) * 100);
      return [
        { name: 'Bubble Sort', value: bubblePerc },
        { name: 'Merge Sort', value: 100 - bubblePerc }
      ];
    }
    const latestParallel = history.find(h => h.mode === 'parallel');
    if (latestParallel) {
      const totalTime = latestParallel.bubbleTime + latestParallel.mergeTime;
      if (totalTime === 0) return [{ name: 'Bubble Sort', value: 50 }, { name: 'Merge Sort', value: 50 }];
      const bubblePerc = Math.round((latestParallel.bubbleTime / totalTime) * 100);
      return [
        { name: 'Bubble Sort', value: bubblePerc },
        { name: 'Merge Sort', value: 100 - bubblePerc }
      ];
    }
    return [];
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', margin: 0 }}>Performance Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Inspect microsecond execution times, operations comparisons, and scale complexity trends.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={handleExportCSV} className="btn btn-secondary" title="Export logs as CSV">
            <Download size={16} />
            Export CSV
          </button>
          <button onClick={handlePrintPDF} className="btn btn-secondary" title="Print dashboard report">
            <Printer size={16} />
            Print Report
          </button>
        </div>
      </div>

      {/* User Statistics Row */}
      <div className="metrics-grid" style={{ marginBottom: '32px' }}>
        <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
          <div className="metric-icon purple">
            <Cpu size={20} />
          </div>
          <div className="metric-info">
            <h4>Total Benchmarks</h4>
            <p>{stats.totalTests}</p>
            <span>Saved test records</span>
          </div>
        </div>

        <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
          <div className="metric-icon cyan">
            <Clock size={20} />
          </div>
          <div className="metric-info">
            <h4>Bubble Avg Time</h4>
            <p>{stats.bubbleAvgTime > 0 ? `${stats.bubbleAvgTime.toFixed(3)} ms` : '—'}</p>
            <span>Avg of {stats.totalTests} runs</span>
          </div>
        </div>

        <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
          <div className="metric-icon pink">
            <TrendingUp size={20} />
          </div>
          <div className="metric-info">
            <h4>Merge Avg Time</h4>
            <p>{stats.mergeAvgTime > 0 ? `${stats.mergeAvgTime.toFixed(3)} ms` : '—'}</p>
            <span>Avg of {stats.totalTests} runs</span>
          </div>
        </div>

        <div className="glass-panel metric-card" style={{ padding: '16px 20px' }}>
          <div className="metric-icon orange">
            <Award size={20} />
          </div>
          <div className="metric-info">
            <h4>Leaderboard Best</h4>
            <p style={{ fontSize: '1.05rem' }}>
              {stats.fastestRun ? `${stats.fastestRun.algo} (${stats.fastestRun.time}ms)` : '—'}
            </p>
            <span>Fastest sort on size {stats.fastestRun ? stats.fastestRun.size : '0'}</span>
          </div>
        </div>
      </div>

      {/* Main Benchmarking and Analysis Panel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '24px', marginBottom: '32px' }} className="charts-grid">
        {/* Dynamic benchmark runner panel */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} /> Performance Benchmark Room
          </h3>
          <form onSubmit={handleQuickBenchmark} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label>Input Size (N)</label>
              <select 
                value={benchSize} 
                onChange={(e) => setBenchSize(Number(e.target.value))} 
                className="form-input"
                disabled={isBenchmarking}
              >
                <option value="100">100 items</option>
                <option value="500">500 items</option>
                <option value="1000">1,000 items</option>
                <option value="2000">2,000 items</option>
                <option value="4000">4,000 items (Max Bubble)</option>
              </select>
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <label>Data Distribution</label>
              <select 
                value={benchDist} 
                onChange={(e) => setBenchDist(e.target.value)} 
                className="form-input"
                disabled={isBenchmarking}
              >
                <option value="random">Randomly Shuffled</option>
                <option value="sorted">Already Sorted</option>
                <option value="reversed">Reversed / Descending</option>
                <option value="nearly_sorted">Nearly Sorted (5% Swapped)</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary btn-glow" disabled={isBenchmarking} style={{ width: '100%' }}>
              <Play size={16} fill="currentColor" />
              {isBenchmarking ? 'Processing...' : 'Run Benchmark'}
            </button>
          </form>

          <button 
            onClick={handleRunScalingTest} 
            className="btn btn-secondary" 
            disabled={isBenchmarking}
            style={{ width: '100%', border: '1px solid var(--primary)', color: 'var(--primary)' }}
          >
            <LineChart size={16} />
            Generate scaling N-curve
          </button>

          {/* Quick Metrics display */}
          {currentRunMetrics && (
            <div style={{ marginTop: '10px', padding: '16px', background: 'rgba(148,163,184,0.06)', borderRadius: '10px', border: '1px solid var(--card-border)', fontSize: '0.85rem' }}>
              <h4 style={{ margin: '0 0 10px 0', borderBottom: '1px solid var(--card-border)', paddingBottom: '6px' }}>
                Latest Run Results (N = {currentRunMetrics.size})
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <strong style={{ color: 'var(--primary)' }}>Bubble Sort:</strong>
                  <div style={{ marginTop: '4px' }}>Time: {currentRunMetrics.bubble.timeMs}ms</div>
                  <div>Comps: {currentRunMetrics.bubble.comparisons.toLocaleString()}</div>
                  <div>Swaps: {currentRunMetrics.bubble.swaps.toLocaleString()}</div>
                  <div>Score: {currentRunMetrics.bubble.score}/100</div>
                </div>
                <div>
                  <strong style={{ color: 'var(--secondary)' }}>Merge Sort:</strong>
                  <div style={{ marginTop: '4px' }}>Time: {currentRunMetrics.merge.timeMs}ms</div>
                  <div>Comps: {currentRunMetrics.merge.comparisons.toLocaleString()}</div>
                  <div>Writes: {currentRunMetrics.merge.swaps.toLocaleString()}</div>
                  <div>Score: {currentRunMetrics.merge.score}/100</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Charts Container */}
        <div className="glass-panel chart-card" style={{ padding: '24px' }}>
          <div className="chart-header">
            <div>
              <h3 style={{ margin: 0 }}>Complexity Scaling Curve</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                CPU Execution time (milliseconds) vs Array input size (N)
              </span>
            </div>
          </div>
          <Charts type="line" scalingData={scalingData} />
        </div>
      </div>

      {/* Comparative Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px', marginBottom: '32px' }} className="charts-grid">
        {/* Bar chart compares comparisons */}
        <div className="glass-panel chart-card" style={{ padding: '24px' }}>
          <div className="chart-header">
            <div>
              <h3 style={{ margin: 0 }}>Comparisons & Swaps Breakdown</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Comparing the operations overheads between Bubble Sort and Merge Sort
              </span>
            </div>
          </div>
          <Charts type="bar" data={getBarChartData()} />
        </div>

        {/* Pie chart compares time percentage */}
        <div className="glass-panel chart-card" style={{ padding: '24px' }}>
          <div className="chart-header">
            <div>
              <h3 style={{ margin: 0 }}>Execution Time Share</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Percentage share of CPU processing overhead
              </span>
            </div>
          </div>
          <Charts type="pie" data={getPieChartData()} />
        </div>
      </div>

      {/* History Table logs */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--card-border)', paddingBottom: '12px' }}>
          <h3 style={{ margin: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Database size={20} /> Saved Test Run History
          </h3>
          {history.length > 0 && (
            <button onClick={clearHistory} className="btn btn-secondary" style={{ color: 'var(--danger)', padding: '6px 12px', fontSize: '0.85rem' }}>
              <Trash2 size={14} />
              Clear All Logs
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Database size={32} style={{ marginBottom: '12px', strokeWidth: 1.5 }} />
            <p>No historical benchmark runs found. Run a simulation in the Visualizer or a CPU test room to record data.</p>
          </div>
        ) : (
          <div className="complexity-table-wrapper" style={{ maxHeight: '400px', overflowY: 'auto' }}>
            <table className="complexity-table" style={{ fontSize: '0.9rem' }}>
              <thead>
                <tr>
                  <th>Time / Mode</th>
                  <th>N Size</th>
                  <th>Distribution</th>
                  <th>Bubble Sort Result</th>
                  <th>Merge Sort Result</th>
                  <th>Efficiency Speedup</th>
                </tr>
              </thead>
              <tbody>
                {history.map((run) => {
                  const date = new Date(run.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                  
                  if (run.mode === 'parallel') {
                    const speedup = run.bubbleTime / run.mergeTime;
                    return (
                      <tr key={run.id}>
                        <td>
                          <div>{date}</div>
                          <span className="badge badge-primary" style={{ fontSize: '0.65rem', marginTop: '4px' }}>Parallel</span>
                        </td>
                        <td style={{ fontWeight: 'bold' }}>{run.arraySize}</td>
                        <td style={{ textTransform: 'capitalize' }}>{run.distribution.replace('_', ' ')}</td>
                        <td>
                          <div>Time: <strong style={{ color: 'var(--primary)' }}>{run.bubbleTime} ms</strong></div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Ops: {run.bubbleComparisons} / {run.bubbleSwaps}
                          </div>
                        </td>
                        <td>
                          <div>Time: <strong style={{ color: 'var(--secondary)' }}>{run.mergeTime} ms</strong></div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Ops: {run.mergeComparisons} / {run.mergeSwaps}
                          </div>
                        </td>
                        <td>
                          <span className="badge badge-success">
                            {speedup > 1 ? `${speedup.toFixed(1)}x Faster` : '1.0x'}
                          </span>
                        </td>
                      </tr>
                    );
                  } else {
                    const isBubble = run.algorithm === 'bubble';
                    return (
                      <tr key={run.id}>
                        <td>
                          <div>{date}</div>
                          <span className="badge badge-secondary" style={{ fontSize: '0.65rem', marginTop: '4px' }}>Single</span>
                        </td>
                        <td style={{ fontWeight: 'bold' }}>{run.arraySize}</td>
                        <td style={{ textTransform: 'capitalize' }}>{run.distribution.replace('_', ' ')}</td>
                        <td colSpan={2}>
                          <div>
                            Algorithm: <strong>{isBubble ? 'Bubble Sort' : 'Merge Sort'}</strong>
                          </div>
                          <div>
                            Time: <strong style={{ color: isBubble ? 'var(--primary)' : 'var(--secondary)' }}>{run.executionTime} ms</strong> | 
                            Ops: {run.comparisons.toLocaleString()} comps / {run.swaps.toLocaleString()} swaps
                          </div>
                        </td>
                        <td>
                          <span className="badge badge-primary">Score: {run.score}/100</span>
                        </td>
                      </tr>
                    );
                  }
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
