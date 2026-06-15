import React, { useState } from 'react';
import InputBox from './components/InputBox';
import ResultCard from './components/ResultCard';
import Visualizer from './components/Visualizer';
import { bubbleSort } from './algorithms/bubbleSort';
import { mergeSort } from './algorithms/mergeSort';

function App() {
  const [currentArray, setCurrentArray] = useState([]);
  const [bubbleResults, setBubbleResults] = useState(null);
  const [mergeResults, setMergeResults] = useState(null);
  const [isComparing, setIsComparing] = useState(false);

  const runComparison = (arr) => {
    setIsComparing(true);
    setCurrentArray(arr);

    // Use setTimeout to allow UI to update before heavy computation
    setTimeout(() => {
      const bRes = bubbleSort(arr);
      const mRes = mergeSort(arr);
      
      setBubbleResults(bRes);
      setMergeResults(mRes);
      setIsComparing(false);
    }, 100);
  };

  const handleGenerateRandom = (arr) => {
    setCurrentArray(arr);
    setBubbleResults(null);
    setMergeResults(null);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500 mb-4">
            Sort Performance Comparator
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Compare the efficiency of Bubble Sort and Merge Sort algorithms in real-time. 
            Observe how O(n²) vs O(n log n) performs with different data sets.
          </p>
        </header>

        <InputBox 
          onRunComparison={runComparison} 
          onGenerateRandom={handleGenerateRandom} 
        />

        {currentArray.length > 0 && (
          <Visualizer array={currentArray} title="Current Array Visualization" />
        )}

        {isComparing ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
            <p className="text-slate-400 text-xl font-medium">Computing performance metrics...</p>
          </div>
        ) : (
          (bubbleResults || mergeResults) && (
            <div className="grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <ResultCard 
                title="Bubble Sort" 
                results={bubbleResults} 
                color="border-indigo-500" 
              />
              <ResultCard 
                title="Merge Sort" 
                results={mergeResults} 
                color="border-pink-500" 
              />
            </div>
          )
        )}

        <footer className="mt-20 text-center text-slate-500 border-t border-slate-800 pt-8">
          <div className="grid md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
            <div>
              <h4 className="text-indigo-400 font-bold mb-2 uppercase text-sm tracking-widest">Why the difference?</h4>
              <p className="text-sm leading-relaxed">
                Bubble Sort checks every pair and swaps them, resulting in a quadratic growth of operations. 
                As the input size doubles, the work quadruples.
              </p>
            </div>
            <div>
              <h4 className="text-pink-400 font-bold mb-2 uppercase text-sm tracking-widest">Merge Sort's Secret</h4>
              <p className="text-sm leading-relaxed">
                Merge Sort uses a "Divide and Conquer" approach. By splitting the problem into smaller pieces, 
                it reduces the total number of comparisons to logarithmic growth multiplied by linear work.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
