
import React, { useState } from 'react';

const COLORS = [
  { name: 'Red', class: 'bg-red-500' },
  { name: 'Green', class: 'bg-emerald-500' },
  { name: 'Blue', class: 'bg-blue-500' },
  { name: 'Yellow', class: 'bg-yellow-500' }
];

const TARGET_SEQUENCE = [0, 1, 2, 3]; // Red, Green, Blue, Yellow

export const ColorSequencePuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [current, setCurrent] = useState<number[]>([]);
  const [error, setError] = useState(false);

  const handleClick = (idx: number) => {
    const next = [...current, idx];
    if (next[next.length - 1] !== TARGET_SEQUENCE[next.length - 1]) {
      setError(true);
      setTimeout(() => {
        setError(false);
        setCurrent([]);
      }, 500);
      return;
    }

    setCurrent(next);
    if (next.length === TARGET_SEQUENCE.length) {
      onUnlock();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-8 w-full">
      <div className="flex gap-4">
        {COLORS.map((color, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`w-16 h-16 rounded-lg ${color.class} border-4 border-slate-900 shadow-lg active:scale-95 transition-transform`}
          />
        ))}
      </div>
      
      <div className="flex gap-2">
        {[0, 1, 2, 3].map((_, i) => (
          <div 
            key={i} 
            className={`w-4 h-4 rounded-full border border-slate-600 ${
              error ? 'bg-red-500 animate-shake' : 
              i < current.length ? COLORS[current[i]].class : 'bg-transparent'
            }`} 
          />
        ))}
      </div>

      <p className="text-slate-400 text-xs uppercase tracking-widest font-mono">
        Sequence input required
      </p>
    </div>
  );
};
