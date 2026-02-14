
import React, { useState } from 'react';

export const SliderSyncPuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [values, setValues] = useState([10, 80, 40]);

  const handleChange = (i: number, v: number) => {
    const next = [...values];
    next[i] = v;
    setValues(next);
    
    // Check if all are near 50
    if (next.every(val => Math.abs(val - 50) < 5)) {
      onUnlock();
    }
  };

  return (
    <div className="w-full space-y-8">
      {values.map((v, i) => (
        <div key={i} className="flex items-center gap-4">
          <span className="text-slate-500 font-mono text-xs w-8">{v}%</span>
          <input
            type="range"
            min="0"
            max="100"
            value={v}
            onChange={(e) => handleChange(i, parseInt(e.target.value))}
            className="flex-1 accent-cyan-500 bg-slate-700 rounded-lg h-2"
          />
        </div>
      ))}
      <div className="text-center pt-4">
        <div className={`
          inline-block px-3 py-1 rounded border text-[10px] font-bold uppercase tracking-widest
          ${values.every(val => Math.abs(val - 50) < 5) ? 'text-emerald-500 border-emerald-500' : 'text-amber-500 border-amber-500'}
        `}>
          Stability: {values.every(val => Math.abs(val - 50) < 5) ? 'OPTIMAL' : 'CRITICAL'}
        </div>
      </div>
    </div>
  );
};
