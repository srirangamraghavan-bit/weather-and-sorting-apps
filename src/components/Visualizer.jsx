import React from 'react';

const Visualizer = ({ array, title }) => {
  if (!array || array.length === 0) return null;

  const maxVal = Math.max(...array);

  return (
    <div className="glass-card w-full mb-8">
      <h3 className="text-lg font-semibold mb-4 text-slate-400">{title}</h3>
      <div className="flex items-end justify-center h-48 gap-1 px-4">
        {array.map((value, idx) => (
          <div
            key={idx}
            className="bg-indigo-500 rounded-t-sm transition-all duration-500 hover:bg-indigo-400 cursor-help"
            style={{
              height: `${(value / maxVal) * 100}%`,
              width: `${Math.max(4, 100 / array.length)}%`,
            }}
            title={`Value: ${value}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Visualizer;
