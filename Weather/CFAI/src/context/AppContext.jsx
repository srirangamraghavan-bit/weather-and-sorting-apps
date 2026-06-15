import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // History Log of runs
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('benchmark_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Notifications State
  const [notifications, setNotifications] = useState([]);

  // Apply Theme class
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync History
  useEffect(() => {
    localStorage.setItem('benchmark_history', JSON.stringify(history));
  }, [history]);

  // Toggle Theme Function
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    addNotification('Theme switched successfully!', 'info');
  };

  // Add a Toast Notification
  const addNotification = (message, type = 'info') => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { id, message, type }]);
    
    // Auto remove
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3500);
  };

  // Save a benchmark test run
  const saveTestRun = (runData) => {
    const newRun = {
      id: Date.now() + '-' + Math.floor(Math.random() * 1000),
      timestamp: new Date().toISOString(),
      ...runData
    };
    setHistory(prev => [newRun, ...prev].slice(0, 50)); // limit to last 50 entries
  };

  // Clear History
  const clearHistory = () => {
    setHistory([]);
    addNotification('Test history cleared.', 'warning');
  };

  // Compute stats for User Statistics Dashboard
  const getStats = () => {
    if (history.length === 0) {
      return {
        totalTests: 0,
        bubbleAvgTime: 0,
        mergeAvgTime: 0,
        bubbleAvgComparisons: 0,
        mergeAvgComparisons: 0,
        fastestRun: null,
      };
    }

    const bubbleRuns = history.filter(h => h.algorithm === 'bubble' || h.bubbleTime !== undefined);
    const mergeRuns = history.filter(h => h.algorithm === 'merge' || h.mergeTime !== undefined);

    let bubbleSumTime = 0, bubbleCount = 0;
    let mergeSumTime = 0, mergeCount = 0;
    let bubbleSumComp = 0, mergeSumComp = 0;
    
    let fastestVal = Infinity;
    let fastestName = '';
    let fastestSize = 0;

    history.forEach(run => {
      // Single algo run or parallel comparisons
      if (run.bubbleTime !== undefined) {
        bubbleSumTime += run.bubbleTime;
        bubbleSumComp += run.bubbleComparisons || 0;
        bubbleCount++;
        if (run.bubbleTime < fastestVal && run.bubbleTime > 0) {
          fastestVal = run.bubbleTime;
          fastestName = 'Bubble Sort';
          fastestSize = run.arraySize;
        }
      }
      if (run.mergeTime !== undefined) {
        mergeSumTime += run.mergeTime;
        mergeSumComp += run.mergeComparisons || 0;
        mergeCount++;
        if (run.mergeTime < fastestVal && run.mergeTime > 0) {
          fastestVal = run.mergeTime;
          fastestName = 'Merge Sort';
          fastestSize = run.arraySize;
        }
      }
    });

    return {
      totalTests: history.length,
      bubbleAvgTime: bubbleCount > 0 ? parseFloat((bubbleSumTime / bubbleCount).toFixed(4)) : 0,
      mergeAvgTime: mergeCount > 0 ? parseFloat((mergeSumTime / mergeCount).toFixed(4)) : 0,
      bubbleAvgComparisons: bubbleCount > 0 ? Math.round(bubbleSumComp / bubbleCount) : 0,
      mergeAvgComparisons: mergeCount > 0 ? Math.round(mergeSumComp / mergeCount) : 0,
      fastestRun: fastestVal !== Infinity ? {
        time: parseFloat(fastestVal.toFixed(4)),
        algo: fastestName,
        size: fastestSize
      } : null
    };
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      history,
      saveTestRun,
      clearHistory,
      notifications,
      addNotification,
      getStats
    }}>
      {children}
      
      {/* Toast Notification Renderer */}
      <div className="toast-container">
        {notifications.map(n => (
          <div key={n.id} className={`toast toast-${n.type}`}>
            <span>{n.message}</span>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
