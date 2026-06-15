import React from 'react';

export const SortVisualizer = ({
  array = [],
  compare = [],
  swap = [],
  sortedIndices = [],
  writeIndex = null,
  subArrayRange = [],
  title = 'Algorithm Sort',
  type = 'bubble', // bubble or merge
  activeMetrics = { comparisons: 0, swaps: 0 }
}) => {
  const maxVal = Math.max(...array, 1);
  const showValues = array.length <= 25;

  const getBarStyles = (index) => {
    const isComparing = compare.includes(index);
    const isSwapping = swap.includes(index) || writeIndex === index;
    const isSorted = sortedIndices.includes(index);
    const isInRange = subArrayRange.length === 2 && index >= subArrayRange[0] && index <= subArrayRange[1];

    let background = 'linear-gradient(180deg, var(--bar-default) 0%, rgba(100, 116, 139, 0.15) 100%)';
    let boxShadow = 'none';
    let zIndex = 1;
    let transform = 'scale(1)';

    if (isSwapping) {
      // Golden Amber Gradient
      background = 'linear-gradient(180deg, #fbbf24 0%, #d97706 100%)';
      boxShadow = '0 0 16px rgba(251, 191, 36, 0.7)';
      zIndex = 10;
      transform = 'scale(1.08)';
    } else if (isComparing) {
      // Crimson Red Gradient
      background = 'linear-gradient(180deg, #ff4b72 0%, #dc2626 100%)';
      boxShadow = '0 0 16px rgba(244, 63, 94, 0.7)';
      zIndex = 10;
      transform = 'scale(1.08)';
    } else if (isSorted) {
      // Emerald Green Gradient
      background = 'linear-gradient(180deg, #34d399 0%, #059669 100%)';
      boxShadow = '0 0 6px rgba(52, 211, 153, 0.2)';
    } else if (isInRange) {
      // Soft Purple Range
      background = 'linear-gradient(180deg, #c084fc 0%, rgba(168, 85, 247, 0.4) 100%)';
      boxShadow = '0 0 6px rgba(168, 85, 247, 0.1)';
    }

    return {
      background,
      boxShadow,
      zIndex,
      transform
    };
  };

  return (
    <div className="glass-panel visualizer-canvas">
      {/* Header Info */}
      <div className="visualizer-canvas-header">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            {title}
          </h3>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {type === 'bubble' ? 'Time: O(N²) | Space: O(1)' : 'Time: O(N log N) | Space: O(N)'}
          </span>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem' }}>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)' }}>Comps:</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{activeMetrics.comparisons}</strong>
          </div>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)' }}>{type === 'bubble' ? 'Swaps:' : 'Writes:'}</span>
            <strong style={{ fontFamily: 'var(--font-mono)' }}>{activeMetrics.swaps}</strong>
          </div>
        </div>
      </div>

      {/* Bars Canvas */}
      <div className="bars-container">
        {array.map((val, idx) => {
          const heightPercent = (val / maxVal) * 100;
          const barStyle = getBarStyles(idx);
          const isComparing = compare.includes(idx);
          const isSwapping = swap.includes(idx) || writeIndex === idx;

          return (
            <div
              key={idx}
              className="bar"
              style={{
                height: `${Math.max(heightPercent, 4)}%`,
                background: barStyle.background,
                boxShadow: barStyle.boxShadow,
                zIndex: barStyle.zIndex,
                transform: barStyle.transform,
                transition: 'height 0.1s ease, background 0.1s ease, transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              {/* Active neon pointer dot at the bottom of the active bar */}
              {(isComparing || isSwapping) && (
                <div style={{
                  position: 'absolute',
                  bottom: '-8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  backgroundColor: isSwapping ? 'var(--bar-swap)' : 'var(--bar-compare)',
                  boxShadow: `0 0 10px ${isSwapping ? 'var(--bar-swap)' : 'var(--bar-compare)'}`,
                  zIndex: 20
                }} />
              )}

              {showValues && (
                <span 
                  className="bar-val"
                  style={{
                    color: isComparing ? 'var(--bar-compare)' : isSwapping ? 'var(--bar-swap)' : 'var(--text-secondary)',
                    fontWeight: (isComparing || isSwapping) ? 'bold' : 'normal'
                  }}
                >
                  {val}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Visualizer Legend */}
      <div style={{
        marginTop: '16px',
        display: 'flex',
        justifyContent: 'center',
        gap: '16px',
        fontSize: '0.75rem',
        color: 'var(--text-secondary)',
        borderTop: '1px solid var(--card-border)',
        paddingTop: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', backgroundColor: 'var(--bar-default)', borderRadius: '2px' }}></div>
          <span>Unsorted</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', backgroundColor: 'var(--bar-compare)', borderRadius: '2px' }}></div>
          <span>Comparing</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', backgroundColor: 'var(--bar-swap)', borderRadius: '2px' }}></div>
          <span>{type === 'bubble' ? 'Swap' : 'Write'}</span>
        </div>
        {type === 'merge' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '10px', height: '10px', backgroundColor: 'rgba(139, 92, 246, 0.4)', borderRadius: '2px' }}></div>
            <span>Merge Range</span>
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: '10px', height: '10px', backgroundColor: 'var(--bar-sorted)', borderRadius: '2px' }}></div>
          <span>Sorted</span>
        </div>
      </div>
    </div>
  );
};
export default SortVisualizer;
