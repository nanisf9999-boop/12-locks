
import React, { useState } from 'react';

export const PatternGridPuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [grid, setGrid] = useState<boolean[]>(new Array(9).fill(false));
  
  // Pattern: Corners and Center (X pattern)
  const TARGET = [true, false, true, false, true, false, true, false, true];

  const toggle = (i: number) => {
    const next = [...grid];
    next[i] = !next[i];
    setGrid(next);

    if (next.every((v, idx) => v === TARGET[idx])) {
      onUnlock();
    }
  };

  return (
    <div className="grid grid-cols-3 gap-2">
      {grid.map((active, i) => (
        <button
          key={i}
          onClick={() => toggle(i)}
          className={`
            w-16 h-16 rounded border-2 transition-all duration-200
            ${active 
              ? 'bg-cyan-500 border-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.4)]' 
              : 'bg-slate-900 border-slate-700 hover:border-slate-500'}
          `}
        />
      ))}
    </div>
  );
};
