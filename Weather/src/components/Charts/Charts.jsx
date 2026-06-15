import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, registerables } from 'chart.js';
import { Thermometer, Droplets, Wind, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';

// Register ChartJS components
ChartJS.register(...registerables);

export const Charts = ({ report }) => {
  const { theme } = useTheme();
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('temp');

  const isDark = theme === 'dark';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  const textColor = isDark ? '#94a3b8' : '#64748b';

  // Format labels: Days of the week
  const labels = report.dailyForecast.map((day) => {
    const date = new Date(day.date);
    return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : language, { weekday: 'short', month: 'numeric', day: 'numeric' });
  });

  const getChartData = () => {
    switch (activeTab) {
      case 'temp':
        return {
          labels,
          datasets: [
            {
              label: 'Max Temp (°C)',
              data: report.dailyForecast.map((d) => d.tempMax),
              borderColor: '#f97316',
              backgroundColor: 'rgba(249, 115, 22, 0.15)',
              borderWidth: 3,
              tension: 0.3,
              fill: true,
              pointBackgroundColor: '#f97316',
              pointHoverRadius: 6,
            },
            {
              label: 'Min Temp (°C)',
              data: report.dailyForecast.map((d) => d.tempMin),
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.05)',
              borderWidth: 2,
              borderDash: [5, 5],
              tension: 0.3,
              fill: false,
              pointBackgroundColor: '#3b82f6',
            }
          ]
        };
      case 'humidity':
        return {
          labels,
          datasets: [
            {
              label: 'Precipitation (mm)',
              data: report.dailyForecast.map((d) => d.precipitationSum),
              borderColor: '#06b6d4',
              backgroundColor: 'rgba(6, 182, 212, 0.2)',
              borderWidth: 3,
              tension: 0.3,
              fill: true,
              pointBackgroundColor: '#06b6d4',
            }
          ]
        };
      case 'wind':
        return {
          labels,
          datasets: [
            {
              label: 'UV Index Max',
              data: report.dailyForecast.map((d) => d.uvMax),
              borderColor: '#a855f7',
              backgroundColor: 'rgba(168, 85, 247, 0.15)',
              borderWidth: 3,
              tension: 0.3,
              fill: true,
              pointBackgroundColor: '#a855f7',
            }
          ]
        };
      default:
        return {};
    }
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: textColor,
          font: {
            family: 'Inter',
            size: 12,
            weight: '500'
          }
        }
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#0f172a',
        bodyColor: isDark ? '#94a3b8' : '#475569',
        borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        usePointStyle: true,
      }
    },
    scales: {
      x: {
        grid: {
          color: gridColor,
          drawBorder: false
        },
        ticks: {
          color: textColor,
          font: {
            family: 'Inter',
            size: 11
          }
        }
      },
      y: {
        grid: {
          color: gridColor,
          drawBorder: false
        },
        ticks: {
          color: textColor,
          font: {
            family: 'Inter',
            size: 11
          }
        }
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
      {/* Chart controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <h3 className="section-title" style={{ fontSize: '1.2rem', margin: 0, fontFamily: 'var(--font-heading)' }}>
          Weather Trends
        </h3>
        
        {/* Toggle buttons */}
        <div style={{ display: 'flex', gap: '6px', background: 'rgba(0, 0, 0, 0.03)', padding: '4px', borderRadius: '10px' }}>
          <button 
            onClick={() => setActiveTab('temp')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'temp' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'temp' ? 'white' : 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: 600,
              fontSize: '0.8rem',
              transition: 'all 0.2s ease'
            }}
          >
            <Thermometer size={14} />
            <span>Temp</span>
          </button>

          <button 
            onClick={() => setActiveTab('humidity')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'humidity' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'humidity' ? 'white' : 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: 600,
              fontSize: '0.8rem',
              transition: 'all 0.2s ease'
            }}
          >
            <Droplets size={14} />
            <span>Rain</span>
          </button>

          <button 
            onClick={() => setActiveTab('wind')}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === 'wind' ? 'var(--primary)' : 'transparent',
              color: activeTab === 'wind' ? 'white' : 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: 600,
              fontSize: '0.8rem',
              transition: 'all 0.2s ease'
            }}
          >
            <Sun size={14} />
            <span>UV Index</span>
          </button>
        </div>
      </div>

      {/* Chart Canvas Wrapper */}
      <div style={{ height: '320px', position: 'relative', width: '100%' }}>
        <Line data={getChartData()} options={chartOptions} />
      </div>
    </div>
  );
};
export default Charts;
