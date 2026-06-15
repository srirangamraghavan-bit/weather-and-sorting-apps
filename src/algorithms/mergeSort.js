/**
 * Merge Sort algorithm with operation counting and timing.
 * @param {number[]} arr - The array to sort.
 * @returns {object} - Sorted array and metrics.
 */
export const mergeSort = (arr) => {
  let comparisons = 0;
  const startTime = performance.now();

  const merge = (left, right) => {
    let result = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while (leftIndex < left.length && rightIndex < right.length) {
      comparisons++;
      if (left[leftIndex] < right[rightIndex]) {
        result.push(left[leftIndex]);
        leftIndex++;
      } else {
        result.push(right[rightIndex]);
        rightIndex++;
      }
    }

    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex));
  };

  const sort = (inputArray) => {
    if (inputArray.length <= 1) return inputArray;

    const mid = Math.floor(inputArray.length / 2);
    const left = inputArray.slice(0, mid);
    const right = inputArray.slice(mid);

    return merge(sort(left), sort(right));
  };

  const sortedArray = sort([...arr]);
  const endTime = performance.now();
  const time = (endTime - startTime).toFixed(4);

  return {
    sortedArray,
    comparisons,
    time,
    complexity: 'O(n log n)'
  };
};
