import React, { useState } from 'react';
import { BookOpen, HelpCircle, GraduationCap, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';

export const Learning = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  
  // Flip states for interview card indices
  const [flippedCards, setFlippedCards] = useState({});

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleCardClick = (index) => {
    setFlippedCards(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const tutorials = [
    {
      title: 'What is Bubble Sort?',
      concept: 'Bubble Sort is the simplest comparison-based sorting algorithm. It operates by repeatedly stepping through the array, comparing adjacent elements, and swapping them if they are in the wrong order. This pass is repeated until the list is sorted.',
      pros: ['Very simple to understand and implement.', 'Requires no extra memory (O(1) auxiliary space).', 'Stable sorting algorithm.'],
      cons: ['Highly inefficient with a time complexity of O(N²).', 'Performs a large number of write/swap operations.', 'Unsuitable for production use on large datasets.'],
      app: 'Often used for educational purposes to introduce sorting logic, or for nearly-sorted small arrays where insertion or bubble sort optimized checks run fast.'
    },
    {
      title: 'What is Merge Sort?',
      concept: 'Merge Sort is a highly efficient, comparison-based, divide-and-conquer sorting algorithm. It works by recursively splitting the unsorted array in half until individual elements remain, and then merging those sorted sub-arrays back together.',
      pros: ['Guaranteed O(N log N) performance in best, average, and worst cases.', 'Stable sorting algorithm.', 'Highly parallelizable (easy to split across threads).'],
      cons: ['Requires O(N) auxiliary memory space to store split copies.', 'Can be slower than Quick Sort for small/medium arrays in practice.', 'Not in-place (copies memory).'],
      app: 'Used when stability is critical (e.g. database indexing), for sorting linked lists, and in external sorting where data resides in storage drives and cannot fit entirely in RAM.'
    }
  ];

  const interviewQuestions = [
    {
      question: 'Why is Merge Sort preferred for sorting linked lists?',
      answer: 'Linked lists have sequential access patterns rather than random indexing. Merge Sort splits and merges sequentially without needing index jumps (unlike Quick Sort or Heap Sort). Furthermore, it can merge lists in-place with O(1) space simply by rearranging node pointers, bypassing its usual O(N) memory requirement!'
    },
    {
      question: 'What does "sorting stability" mean, and is Bubble Sort stable?',
      answer: 'Stability means that elements with identical values maintain their original relative order. Bubble Sort is stable because it only swaps adjacent elements when the left element is strictly greater than the right element. Equal values are never swapped, preserving their initial sequence.'
    },
    {
      question: 'What is the worst-case space complexity of Merge Sort, and why?',
      answer: 'O(N) auxiliary space. During the merging stage, Merge Sort must copy elements of the active sub-arrays into temporary helper buffers before performing comparisons and writing them back. This requires allocating memory of size N.'
    },
    {
      question: 'Can Bubble Sort achieve O(N) linear time complexity?',
      answer: 'Yes, in its optimized version. By introducing a "swapped" boolean flag that monitors whether any swap occurred during a full pass, we can immediately break the loops early if the array is already sorted, resulting in O(N) comparisons and 0 swaps.'
    }
  ];

  return (
    <div className="container animate-fade-in" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--card-border)', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>Learning Center</h1>
        <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
          Explore detailed tutorials, compare implementation traits, and practice sorting interview questions.
        </p>
      </div>

      {/* Tutorials Accordion */}
      <h2 style={{ fontSize: '1.4rem', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <GraduationCap size={20} /> Algorithm Reference Manual
      </h2>
      <div className="tutorial-section">
        <div className="tutorial-accordion">
          {tutorials.map((tut, index) => {
            const isOpen = activeAccordion === index;
            return (
              <div key={index} className="accordion-item">
                <div className="accordion-header" onClick={() => toggleAccordion(index)}>
                  <span>{tut.title}</span>
                  <ArrowRight 
                    size={18} 
                    style={{ 
                      transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform var(--transition-fast)'
                    }} 
                  />
                </div>
                {isOpen && (
                  <div className="accordion-content">
                    <div>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>Core Concept</h4>
                      <p>{tut.concept}</p>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '10px' }}>
                      <div>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)', marginBottom: '8px' }}>
                          <CheckCircle2 size={16} /> Advantages
                        </h4>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0, fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {tut.pros.map((p, i) => <li key={i}>• {p}</li>)}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--danger)', marginBottom: '8px' }}>
                          <AlertTriangle size={16} /> Disadvantages
                        </h4>
                        <ul style={{ listStyleType: 'none', paddingLeft: 0, fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {tut.cons.map((c, i) => <li key={i}>• {c}</li>)}
                        </ul>
                      </div>
                    </div>

                    <div style={{ marginTop: '12px', borderTop: '1px solid var(--card-border)', paddingTop: '12px' }}>
                      <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Real-World Application</h4>
                      <p style={{ fontSize: '0.9rem' }}>{tut.app}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Interview Questions (Flipping Cards) */}
      <h2 style={{ fontSize: '1.4rem', margin: '40px 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <HelpCircle size={20} /> Interview Q&A Flashcards
      </h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
        Click any flashcard to flip it and reveal the answer. Great for technical interview preparation!
      </p>

      <div className="qa-grid">
        {interviewQuestions.map((qa, index) => {
          const isFlipped = !!flippedCards[index];
          return (
            <div 
              key={index} 
              className={`flip-card ${isFlipped ? 'flipped' : ''}`}
              onClick={() => handleCardClick(index)}
            >
              <div className="flip-card-inner">
                {/* Front Side */}
                <div className="flip-card-front">
                  <h4>Question {index + 1}</h4>
                  <p>{qa.question}</p>
                  <span className="card-hint">Click to reveal answer</span>
                </div>
                {/* Back Side */}
                <div className="flip-card-back">
                  <h4>Answer</h4>
                  <p>{qa.answer}</p>
                  <span className="card-hint" style={{ color: 'var(--primary)' }}>Click to flip back</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Learning;
