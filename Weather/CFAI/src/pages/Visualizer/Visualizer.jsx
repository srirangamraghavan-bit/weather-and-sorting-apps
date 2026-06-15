import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Controls } from '../../components/Controls/Controls';
import { SortVisualizer } from '../../components/SortVisualizer/SortVisualizer';
import { DashboardCards } from '../../components/DashboardCards/DashboardCards';
import { generateBubbleSortSteps, generateMergeSortSteps, benchmarkSort } from '../../utils/sortingAlgorithms';
import { Play, Activity, Award, HelpCircle } from 'lucide-react';

export const Visualizer = () => {
  const { saveTestRun, addNotification } = useApp();

  // Dataset states
  const [arraySize, setArraySize] = useState(30);
  const [distribution, setDistribution] = useState('random');
  const [speed, setSpeed] = useState(50); // delay in ms
  const [isParallel, setIsParallel] = useState(true);
  const [activeSingleAlgo, setActiveSingleAlgo] = useState('bubble'); // 'bubble' or 'merge'

  // Master Initial Array
  const [primaryArray, setPrimaryArray] = useState([]);

  // Visualization Runtime States
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Bubble Sort Runtime state
  const [bubbleState, setBubbleState] = useState({
    array: [],
    compare: [],
    swap: [],
    sortedIndices: [],
    metrics: { comparisons: 0, swaps: 0 }
  });

  // Merge Sort Runtime state
  const [mergeState, setMergeState] = useState({
    array: [],
    compare: [],
    swap: [], // used for write/swaps highlight
    sortedIndices: [],
    writeIndex: null,
    subArrayRange: [],
    metrics: { comparisons: 0, swaps: 0 }
  });

  // Animation trace storage
  const bubbleTraceRef = useRef(null);
  const mergeTraceRef = useRef(null);
  const timerIdRef = useRef(null);

  // Frame Counters
  const bubbleFrameRef = useRef(0);
  const mergeFrameRef = useRef(0);

  // Generate dataset
  const generateDataset = (size = arraySize, dist = distribution) => {
    let arr = [];
    if (dist === 'random') {
      arr = Array.from({ length: size }, () => Math.floor(Math.random() * 280) + 20);
    } else if (dist === 'sorted') {
      arr = Array.from({ length: size }, (_, idx) => Math.round(((idx + 1) / size) * 280) + 20);
    } else if (dist === 'reversed') {
      arr = Array.from({ length: size }, (_, idx) => Math.round(((size - idx) / size) * 280) + 20);
    } else if (dist === 'nearly_sorted') {
      arr = Array.from({ length: size }, (_, idx) => Math.round(((idx + 1) / size) * 280) + 20);
      // swap 5%
      const swapsCount = Math.max(1, Math.floor(size * 0.05));
      for (let i = 0; i < swapsCount; i++) {
        const idx1 = Math.floor(Math.random() * size);
        const idx2 = Math.floor(Math.random() * size);
        const temp = arr[idx1];
        arr[idx1] = arr[idx2];
        arr[idx2] = temp;
      }
    }

    setPrimaryArray(arr);
    resetAnimationStates(arr);
    if (isRunning) {
      clearInterval(timerIdRef.current);
      setIsRunning(false);
      setIsPaused(false);
    }
  };

  // Reset visual state
  const resetAnimationStates = (arr) => {
    setBubbleState({
      array: [...arr],
      compare: [],
      swap: [],
      sortedIndices: [],
      metrics: { comparisons: 0, swaps: 0 }
    });
    setMergeState({
      array: [...arr],
      compare: [],
      swap: [],
      sortedIndices: [],
      writeIndex: null,
      subArrayRange: [],
      metrics: { comparisons: 0, swaps: 0 }
    });
    bubbleFrameRef.current = 0;
    mergeFrameRef.current = 0;
  };

  // Generate array on load
  useEffect(() => {
    generateDataset(arraySize, distribution);
  }, [arraySize, distribution]);

  // Handle speed change mid-simulation
  useEffect(() => {
    if (isRunning && !isPaused) {
      clearInterval(timerIdRef.current);
      startIntervalLoop();
    }
  }, [speed]);

  // Clear timer on dismount
  useEffect(() => {
    return () => clearInterval(timerIdRef.current);
  }, []);

  const handleManualSubmit = (manualNumbers) => {
    setArraySize(manualNumbers.length);
    setPrimaryArray(manualNumbers);
    resetAnimationStates(manualNumbers);
    addNotification(`Manual sequence of ${manualNumbers.length} items loaded.`, 'success');
  };

  // Pause or Resume
  const handlePauseResume = () => {
    if (!isRunning) return;
    if (isPaused) {
      // resume
      setIsPaused(false);
      startIntervalLoop();
      addNotification('Simulation resumed.', 'info');
    } else {
      // pause
      setIsPaused(true);
      clearInterval(timerIdRef.current);
      addNotification('Simulation paused.', 'warning');
    }
  };

  // Force Stop & Reset
  const handleReset = () => {
    clearInterval(timerIdRef.current);
    setIsRunning(false);
    setIsPaused(false);
    resetAnimationStates(primaryArray);
    addNotification('Simulation reset.', 'info');
  };

  // Start Animation
  const handleStart = () => {
    if (primaryArray.length === 0) return;
    
    // Clear previous runs
    clearInterval(timerIdRef.current);
    resetAnimationStates(primaryArray);
    
    // Generate traces
    bubbleTraceRef.current = generateBubbleSortSteps(primaryArray);
    mergeTraceRef.current = generateMergeSortSteps(primaryArray);

    setIsRunning(true);
    setIsPaused(false);
    
    addNotification('Sorting simulation started...', 'info');

    // Run the loop
    setTimeout(() => {
      startIntervalLoop();
    }, 100);
  };

  const startIntervalLoop = () => {
    timerIdRef.current = setInterval(() => {
      let bDone = false;
      let mDone = false;

      // 1. ADVANCE BUBBLE SORT
      if (isParallel || activeSingleAlgo === 'bubble') {
        const bubbleTrace = bubbleTraceRef.current.steps;
        const currentBubbleIdx = bubbleFrameRef.current;
        
        if (currentBubbleIdx < bubbleTrace.length) {
          const step = bubbleTrace[currentBubbleIdx];
          
          // Calculate running metrics
          let comps = 0;
          let swaps = 0;
          // Count operations up to current frame
          for (let f = 0; f <= currentBubbleIdx; f++) {
            if (bubbleTrace[f].compare.length > 0) comps++;
            if (bubbleTrace[f].swap.length > 0) swaps++;
          }

          setBubbleState({
            array: step.array,
            compare: step.compare,
            swap: step.swap,
            sortedIndices: step.sortedIndices,
            metrics: { comparisons: comps, swaps: swaps }
          });
          bubbleFrameRef.current++;
        } else {
          bDone = true;
        }
      } else {
        bDone = true;
      }

      // 2. ADVANCE MERGE SORT
      if (isParallel || activeSingleAlgo === 'merge') {
        const mergeTrace = mergeTraceRef.current.steps;
        const currentMergeIdx = mergeFrameRef.current;

        if (currentMergeIdx < mergeTrace.length) {
          const step = mergeTrace[currentMergeIdx];

          // Calculate running metrics
          let comps = 0;
          let writes = 0;
          for (let f = 0; f <= currentMergeIdx; f++) {
            if (mergeTrace[f].compare.length > 0) comps++;
            if (mergeTrace[f].write) writes++;
          }

          setMergeState({
            array: step.array,
            compare: step.compare,
            swap: step.swap,
            sortedIndices: step.sortedIndices,
            writeIndex: step.write ? step.write.index : null,
            subArrayRange: step.subArrayRange || [],
            metrics: { comparisons: comps, swaps: writes }
          });
          mergeFrameRef.current++;
        } else {
          mDone = true;
        }
      } else {
        mDone = true;
      }

      // 3. CHECK COMPLETION
      const checkBubbleFinished = isParallel || activeSingleAlgo === 'bubble' ? bDone : true;
      const checkMergeFinished = isParallel || activeSingleAlgo === 'merge' ? mDone : true;

      if (checkBubbleFinished && checkMergeFinished) {
        clearInterval(timerIdRef.current);
        setIsRunning(false);
        setIsPaused(false);
        
        // Run benchmarks for true CPU timing
        const bubbleBench = benchmarkSort('bubble', primaryArray.length, distribution);
        const mergeBench = benchmarkSort('merge', primaryArray.length, distribution);

        // Save results to history
        if (isParallel) {
          saveTestRun({
            mode: 'parallel',
            arraySize: primaryArray.length,
            distribution: distribution,
            bubbleTime: bubbleBench.timeMs,
            mergeTime: mergeBench.timeMs,
            bubbleComparisons: bubbleTraceRef.current.comparisons,
            bubbleSwaps: bubbleTraceRef.current.swaps,
            mergeComparisons: mergeTraceRef.current.comparisons,
            mergeSwaps: mergeTraceRef.current.swaps,
            bubbleScore: bubbleBench.score,
            mergeScore: mergeBench.score,
            bubbleMemory: bubbleBench.memoryKb,
            mergeMemory: mergeBench.memoryKb
          });
          addNotification('Parallel simulation complete! Logged to dashboard.', 'success');
        } else {
          const isBubble = activeSingleAlgo === 'bubble';
          const selectedBench = isBubble ? bubbleBench : mergeBench;
          const selectedTrace = isBubble ? bubbleTraceRef.current : mergeTraceRef.current;
          
          saveTestRun({
            mode: 'single',
            algorithm: activeSingleAlgo,
            arraySize: primaryArray.length,
            distribution: distribution,
            executionTime: selectedBench.timeMs,
            comparisons: selectedTrace.comparisons,
            swaps: selectedTrace.swaps,
            score: selectedBench.score,
            memoryKb: selectedBench.memoryKb
          });
          addNotification(`${isBubble ? 'Bubble' : 'Merge'} Sort simulation complete!`, 'success');
        }
      }
    }, speed);
  };

  // Benchmark metrics for the single card
  const getSingleActiveMetrics = () => {
    if (activeSingleAlgo === 'bubble') {
      return {
        execTime: benchmarkSort('bubble', primaryArray.length, distribution).timeMs,
        comps: bubbleState.metrics.comparisons,
        swaps: bubbleState.metrics.swaps
      };
    } else {
      return {
        execTime: benchmarkSort('merge', primaryArray.length, distribution).timeMs,
        comps: mergeState.metrics.comparisons,
        swaps: mergeState.metrics.swaps
      };
    }
  };

  const singleMetrics = getSingleActiveMetrics();

  return (
    <div className="container animate-fade-in" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', margin: 0 }}>Algorithm Visualizer</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            Run Bubble Sort and Merge Sort side-by-side or individually to inspect comparisons and swaps.
          </p>
        </div>
      </div>

      {/* Dashboard Metrics Row */}
      <DashboardCards
        algoName={activeSingleAlgo}
        arraySize={primaryArray.length}
        executionTime={isParallel ? benchmarkSort('bubble', primaryArray.length, distribution).timeMs : singleMetrics.execTime}
        comparisons={isParallel ? bubbleState.metrics.comparisons : singleMetrics.comps}
        swaps={isParallel ? bubbleState.metrics.swaps : singleMetrics.swaps}
        isParallel={isParallel}
        metrics2={
          isParallel
            ? {
                executionTime: benchmarkSort('merge', primaryArray.length, distribution).timeMs,
                comparisons: mergeState.metrics.comparisons,
                swaps: mergeState.metrics.swaps
              }
            : null
        }
      />

      {/* Visualizer and Sidebar Grid */}
      <div className="visualizer-layout">
        {/* Controls Sidebar */}
        <Controls
          arraySize={arraySize}
          setArraySize={setArraySize}
          speed={speed}
          setSpeed={setSpeed}
          isRunning={isRunning}
          isPaused={isPaused}
          onStart={handleStart}
          onPauseResume={handlePauseResume}
          onReset={handleReset}
          onGenerate={() => generateDataset(arraySize, distribution)}
          distribution={distribution}
          setDistribution={setDistribution}
          isParallel={isParallel}
          setIsParallel={setIsParallel}
          onManualSubmit={handleManualSubmit}
        />

        {/* Visualizer canvases */}
        <div className="visualizer-display">
          {/* Tabs for Single View mode */}
          {!isParallel && (
            <div className="glass-panel" style={{ display: 'inline-flex', padding: '6px', gap: '4px', borderRadius: '12px' }}>
              <button
                className={`btn ${activeSingleAlgo === 'bubble' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '6px 16px', fontSize: '0.85rem' }}
                onClick={() => setActiveSingleAlgo('bubble')}
                disabled={isRunning}
              >
                Bubble Sort
              </button>
              <button
                className={`btn ${activeSingleAlgo === 'merge' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ padding: '6px 16px', fontSize: '0.85rem' }}
                onClick={() => setActiveSingleAlgo('merge')}
                disabled={isRunning}
              >
                Merge Sort
              </button>
            </div>
          )}

          {isParallel ? (
            <div className="split-visualizers">
              {/* Bubble Sort Visualizer */}
              <SortVisualizer
                array={bubbleState.array}
                compare={bubbleState.compare}
                swap={bubbleState.swap}
                sortedIndices={bubbleState.sortedIndices}
                title="Bubble Sort Simulation"
                type="bubble"
                activeMetrics={bubbleState.metrics}
              />
              {/* Merge Sort Visualizer */}
              <SortVisualizer
                array={mergeState.array}
                compare={mergeState.compare}
                swap={mergeState.swap}
                sortedIndices={mergeState.sortedIndices}
                writeIndex={mergeState.writeIndex}
                subArrayRange={mergeState.subArrayRange}
                title="Merge Sort Simulation"
                type="merge"
                activeMetrics={mergeState.metrics}
              />
            </div>
          ) : (
            <div>
              {activeSingleAlgo === 'bubble' ? (
                <SortVisualizer
                  array={bubbleState.array}
                  compare={bubbleState.compare}
                  swap={bubbleState.swap}
                  sortedIndices={bubbleState.sortedIndices}
                  title="Bubble Sort Visualizer"
                  type="bubble"
                  activeMetrics={bubbleState.metrics}
                />
              ) : (
                <SortVisualizer
                  array={mergeState.array}
                  compare={mergeState.compare}
                  swap={mergeState.swap}
                  sortedIndices={mergeState.sortedIndices}
                  writeIndex={mergeState.writeIndex}
                  subArrayRange={mergeState.subArrayRange}
                  title="Merge Sort Visualizer"
                  type="merge"
                  activeMetrics={mergeState.metrics}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Visualizer;
