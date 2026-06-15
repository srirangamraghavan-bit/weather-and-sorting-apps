import React from 'react';

const ResultCard = ({ title, results, color }) => {
  if (!results) return null;

  const { sortedArray, comparisons, swaps, time, complexity } = results;

  return (
    <div className={`glass-card flex-1 border-t-4 ${color}`}>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      
      <div className="space-y-4">
        <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
          <p className="text-sm text-slate-400 mb-1 uppercase tracking-wider font-semibold">Sorted Array</p>
          <p className="font-mono text-indigo-300 break-words">
            [{sortedArray.length > 50 
              ? `${sortedArray.slice(0, 50).join(', ')}...` 
              : sortedArray.join(', ')}]
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
            <p className="text-xs text-slate-500 uppercase font-bold">Comparisons</p>
            <p className="text-xl font-bold text-white">{comparisons.toLocaleString()}</p>
          </div>
          
          {swaps !== undefined && (
            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
              <p className="text-xs text-slate-500 uppercase font-bold">Swaps</p>
              <p className="text-xl font-bold text-white">{swaps.toLocaleString()}</p>
            </div>
          )}

          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
            <p className="text-xs text-slate-500 uppercase font-bold">Execution Time</p>
            <p className="text-xl font-bold text-emerald-400">{time} <span className="text-sm font-normal text-slate-400">ms</span></p>
          </div>

          <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
            <p className="text-xs text-slate-500 uppercase font-bold">Complexity</p>
            <p className="text-lg font-bold text-amber-400">{complexity}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
