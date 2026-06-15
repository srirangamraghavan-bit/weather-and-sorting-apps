import React from 'react';

export const ComplexityTable = () => {
  const tableData = [
    {
      name: 'Bubble Sort',
      best: 'O(N)',
      avg: 'O(N²)',
      worst: 'O(N²)',
      space: 'O(1)',
      stable: 'Yes',
      keyDetail: 'Comparison-based. Repeatedly swaps adjacent items. Highly inefficient on large datasets.'
    },
    {
      name: 'Merge Sort',
      best: 'O(N log N)',
      avg: 'O(N log N)',
      worst: 'O(N log N)',
      space: 'O(N)',
      stable: 'Yes',
      keyDetail: 'Divide-and-conquer. Recursively splits, sorts, and merges. Consistent time but requires auxiliary memory.'
    },
    {
      name: 'Quick Sort (Ref)',
      best: 'O(N log N)',
      avg: 'O(N log N)',
      worst: 'O(N²)',
      space: 'O(log N)',
      stable: 'No',
      keyDetail: 'Divide-and-conquer. Partitions around a pivot. Fast in practice, but worst-case occurs on sorted arrays.'
    },
    {
      name: 'Insertion Sort (Ref)',
      best: 'O(N)',
      avg: 'O(N²)',
      worst: 'O(N²)',
      space: 'O(1)',
      stable: 'Yes',
      keyDetail: 'Builds sorted array one element at a time. Very efficient for small or nearly-sorted datasets.'
    }
  ];

  const getComplexityBadgeClass = (complexity, type = 'time') => {
    if (complexity === 'O(1)' || complexity === 'O(log N)') {
      return 'badge-success'; // best space
    }
    if (complexity === 'O(N)') {
      return 'badge-primary'; // decent time, good space
    }
    if (complexity === 'O(N log N)') {
      return 'badge-secondary'; // excellent sorting time
    }
    if (complexity === 'O(N²)') {
      return 'badge-danger'; // bad time
    }
    return 'badge-warning';
  };

  return (
    <div className="complexity-table-wrapper">
      <table className="complexity-table">
        <thead>
          <tr>
            <th>Algorithm</th>
            <th>Best Case</th>
            <th>Average Case</th>
            <th>Worst Case</th>
            <th>Space Complexity</th>
            <th>Stable</th>
            <th>Key Characteristics</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((algo) => (
            <tr 
              key={algo.name} 
              style={{
                background: algo.name.includes('Ref') ? 'rgba(148, 163, 184, 0.02)' : 'transparent',
                opacity: algo.name.includes('Ref') ? 0.75 : 1
              }}
            >
              <td style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                {algo.name}
              </td>
              <td>
                <span className={`badge ${getComplexityBadgeClass(algo.best)}`}>
                  {algo.best}
                </span>
              </td>
              <td>
                <span className={`badge ${getComplexityBadgeClass(algo.avg)}`}>
                  {algo.avg}
                </span>
              </td>
              <td>
                <span className={`badge ${getComplexityBadgeClass(algo.worst)}`}>
                  {algo.worst}
                </span>
              </td>
              <td>
                <span className={`badge ${getComplexityBadgeClass(algo.space)}`}>
                  {algo.space}
                </span>
              </td>
              <td>
                <span className={`badge ${algo.stable === 'Yes' ? 'badge-success' : 'badge-danger'}`} style={{ textTransform: 'none' }}>
                  {algo.stable}
                </span>
              </td>
              <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4, maxWidth: '280px' }}>
                {algo.keyDetail}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default ComplexityTable;
