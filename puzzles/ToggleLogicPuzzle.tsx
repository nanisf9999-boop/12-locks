
import React, { useState } from 'react';

export const ToggleLogicPuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [switches, setSwitches] = useState<boolean[]>(new Array(5).fill(false));

  const toggle = (i: number) => {
    const next = [...switches];
    // Toggle current
    next[i] = !next[i];
    // Toggle neighbors
    if (i > 0) next[i - 1] = !next[i - 1];
    if (i < 4) next[i + 1] = !next[i + 1];
    
    setSwitches(next);

    if (next.every(s => s === true)) {
      setTimeout(onUnlock, 500);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-10 w-full">
      <div className="flex justify-center gap-4">
        {switches.map((on, i) => (
          <div key={i} className="flex flex-col items-center gap-4">
            <div className={`w-3 h-3 rounded-full transition-all duration-300 ${on ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-slate-800 border border-slate-700'}`} />
            <button
              onClick={() => toggle(i)}
              className={`w-12 h-20 rounded-lg border-2 transition-all flex items-center justify-center
                ${on ? 'bg-slate-700 border-emerald-500 translate-y-[-2px]' : 'bg-slate-900 border-slate-700 translate-y-[2px] shadow-inner'}
              `}
            >
              <div className={`w-1 h-8 rounded-full ${on ? 'bg-emerald-400' : 'bg-slate-700'}`} />
            </button>
          </div>
        ))}
      </div>
      <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center max-w-xs">
        Circuit interconnected. System bypass requires all nodes to be synchronized in the "High" state.
      </p>
    </div>
  );
};
