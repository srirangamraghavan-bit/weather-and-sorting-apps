import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export const Charts = ({ type = 'line', data = [], scalingData = [] }) => {
  // Common colors
  const COLORS = {
    bubble: '#a855f7', // purple
    merge: '#06b6d4',  // cyan
    compares: '#f43f5e', // pink/rose
    swaps: '#fbbf24'    // orange/yellow
  };

  if (type === 'line') {
    // Scaling Chart: plots size vs execution time.
    // If no scaling data, use dummy demonstration curve or default to empty
    const hasData = scalingData && scalingData.length > 0;
    
    const chartData = hasData ? scalingData : [
      { size: 100, bubble: 0.05, merge: 0.03 },
      { size: 500, bubble: 1.25, merge: 0.18 },
      { size: 1000, bubble: 5.12, merge: 0.42 },
      { size: 2000, bubble: 21.45, merge: 0.95 },
      { size: 3000, bubble: 48.3, merge: 1.52 }
    ];

    return (
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
            <XAxis dataKey="size" stroke="var(--text-muted)" style={{ fontSize: '0.8rem' }} />
            <YAxis 
              label={{ value: 'Time (ms)', angle: -90, position: 'insideLeft', fill: 'var(--text-muted)', style: { textAnchor: 'middle', fontSize: '0.8rem' } }}
              stroke="var(--text-muted)" 
              style={{ fontSize: '0.8rem' }}
            />
            <Tooltip
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'var(--text-primary)' }}
            />
            <Legend verticalAlign="top" height={36} />
            <Line 
              type="monotone" 
              dataKey={hasData ? "bubble" : "bubble"} 
              name="Bubble Sort O(N²)" 
              stroke={COLORS.bubble} 
              strokeWidth={3} 
              dot={{ r: 4 }}
              activeDot={{ r: 8 }}
            />
            <Line 
              type="monotone" 
              dataKey={hasData ? "merge" : "merge"} 
              name="Merge Sort O(N log N)" 
              stroke={COLORS.merge} 
              strokeWidth={3} 
              dot={{ r: 4 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
        {!hasData && (
          <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px', fontStyle: 'italic' }}>
            *Showing standard demonstration scaling curves. Run a dynamic scaling test to plot your local CPU's performance.
          </p>
        )}
      </div>
    );
  }

  if (type === 'bar') {
    // Operations Comparison Chart (Bubble vs Merge for a specific run)
    // Expects data format: { name: 'Bubble Sort', comparisons: X, swaps: Y }
    const chartData = data.length > 0 ? data : [
      { name: 'Bubble Sort', Comparisons: 12000, 'Swaps/Writes': 6000 },
      { name: 'Merge Sort', Comparisons: 800, 'Swaps/Writes': 1100 }
    ];

    return (
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--card-border)" />
            <XAxis dataKey="name" stroke="var(--text-muted)" style={{ fontSize: '0.8rem' }} />
            <YAxis stroke="var(--text-muted)" style={{ fontSize: '0.8rem' }} />
            <Tooltip
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'var(--text-primary)' }}
            />
            <Legend verticalAlign="top" height={36} />
            <Bar dataKey="Comparisons" fill={COLORS.compares} radius={[4, 4, 0, 0]} />
            <Bar dataKey="Swaps/Writes" fill={COLORS.swaps} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === 'pie') {
    // Execution times share distribution
    const hasData = data && data.length > 0;
    const chartData = hasData ? data : [
      { name: 'Bubble Sort', value: 92 },
      { name: 'Merge Sort', value: 8 }
    ];

    return (
      <div className="chart-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              <Cell fill={COLORS.bubble} />
              <Cell fill={COLORS.merge} />
            </Pie>
            <Tooltip
              formatter={(value) => `${value}%`}
              contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'var(--text-primary)' }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: '20px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '12px', height: '12px', backgroundColor: COLORS.bubble, borderRadius: '50%' }}></div>
            <span>Bubble ({chartData[0].value}%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '12px', height: '12px', backgroundColor: COLORS.merge, borderRadius: '50%' }}></div>
            <span>Merge ({chartData[1].value}%)</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
export default Charts;
