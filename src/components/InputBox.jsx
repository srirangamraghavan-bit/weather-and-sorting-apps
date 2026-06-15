import React, { useState } from 'react';

const InputBox = ({ onRunComparison, onGenerateRandom }) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setError('');
  };

  const validateAndRun = () => {
    if (!inputValue.trim()) {
      setError('Please enter some numbers');
      return;
    }

    // Split by comma or space
    const parts = inputValue.split(/[\s,]+/).filter(x => x.trim() !== '');
    const numbers = parts.map(Number);

    if (numbers.some(isNaN)) {
      setError('Invalid input. Please enter numbers only.');
      return;
    }

    onRunComparison(numbers);
  };

  const handleGenerateRandom = () => {
    const randomArray = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100));
    setInputValue(randomArray.join(', '));
    onGenerateRandom(randomArray);
  };

  return (
    <div className="glass-card w-full max-w-2xl mx-auto mb-8">
      <h2 className="text-xl font-bold mb-4 text-indigo-400">Input Data</h2>
      <div className="flex flex-col gap-4">
        <textarea
          className="input-field w-full h-24 resize-none"
          placeholder="Enter numbers separated by commas or spaces (e.g., 5, 2, 8, 1, 9)"
          value={inputValue}
          onChange={handleInputChange}
        />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <div className="flex gap-4">
          <button onClick={validateAndRun} className="btn-primary flex-1">
            Run Comparison
          </button>
          <button onClick={handleGenerateRandom} className="btn-secondary">
            Generate Random (20)
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputBox;
