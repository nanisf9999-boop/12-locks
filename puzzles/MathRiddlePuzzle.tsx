
import React, { useState } from 'react';
import { Lock } from '../types';

interface Props {
  lock: Lock;
  onUnlock: () => void;
}

const RIDDLES: Record<number, { text: string; answer: string }> = {
  3: {
    text: "I am the sum of all primes that dwell between 1 and 10.",
    answer: "17"
  },
  4: {
    text: "Complete the digital growth: 2, 4, 8, 16, ...",
    answer: "32"
  },
  5: {
    text: "Calculate the total hours in a standard week cycle (24 x 7).",
    answer: "168"
  },
  10: {
    text: "What is the product of 12 multiplied by 12?",
    answer: "144"
  },
  11: {
    text: "What is 100 divided by 4?",
    answer: "25"
  },
  12: {
    text: "What is the sum of forty-two and fifty-eight?",
    answer: "100"
  }
};

export const MathRiddlePuzzle: React.FC<Props> = ({ lock, onUnlock }) => {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  
  const currentRiddle = RIDDLES[lock.id] || { text: "Error: No data", answer: "0" };

  const checkAnswer = () => {
    if (value === currentRiddle.answer) {
      onUnlock();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <p className="text-center text-slate-300 text-lg max-w-sm">
        "{currentRiddle.text}"
      </p>
      
      <div className="flex gap-2">
        <input 
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
          className={`
            bg-slate-900 border-2 w-32 text-center text-2xl p-2 rounded font-orbitron text-cyan-400 outline-none
            ${error ? 'border-red-500 animate-shake' : 'border-slate-700 focus:border-cyan-500'}
          `}
          placeholder="???"
        />
        <button 
          onClick={checkAnswer}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold px-6 rounded transition-colors"
        >
          ENTER
        </button>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
};
