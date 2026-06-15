/**
 * Bubble Sort algorithm with operation counting and timing.
 * @param {number[]} arr - The array to sort.
 * @returns {object} - Sorted array and metrics.
 */
export const bubbleSort = (arr) => {
  const n = arr.length;
  let sortedArray = [...arr];
  let comparisons = 0;
  let swaps = 0;
  const startTime = performance.now();

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      if (sortedArray[j] > sortedArray[j + 1]) {
        // Swap
        [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
        swaps++;
      }
    }
  }

  const endTime = performance.now();
  const time = (endTime - startTime).toFixed(4);

  return {
    sortedArray,
    comparisons,
    swaps,
    time,
    complexity: 'O(n^2)'
  };
};
