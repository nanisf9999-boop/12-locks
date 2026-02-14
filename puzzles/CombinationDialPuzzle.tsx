
import React, { useState } from 'react';

export const CombinationDialPuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [rotation, setRotation] = useState(0);
  const [sequence, setSequence] = useState<number[]>([]);
  const target = [12, 6];

  const handleRotate = (dir: 'cw' | 'ccw') => {
    const step = 30; // 360 / 12 numbers
    setRotation(prev => prev + (dir === 'cw' ? step : -step));
  };

  const getCurrentNumber = () => {
    let deg = ((rotation % 360) + 360) % 360;
    // 0 deg is 12, 30 deg is 1, etc.
    let num = Math.round(deg / 30);
    return num === 0 ? 12 : num;
  };

  const commitNumber = () => {
    const num = getCurrentNumber();
    const nextSeq = [...sequence, num];
    
    // Check if the current number is correct in sequence
    if (num === target[sequence.length]) {
      setSequence(nextSeq);
      if (nextSeq.length === target.length) {
        onUnlock();
      }
    } else {
      setSequence([]);
    }
  };

  const currentNum = getCurrentNumber();

  return (
    <div className="flex flex-col items-center space-y-8">
      <div className="relative w-48 h-48">
        {/* Dial Base */}
        <div className="absolute inset-0 rounded-full border-4 border-slate-700 bg-slate-900 shadow-2xl" />
        
        {/* Numbers */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => (
          <div 
            key={n}
            style={{ transform: `rotate(${n * 30}deg)` }}
            className="absolute inset-0 flex justify-center pt-2 pointer-events-none"
          >
            <span className="text-[10px] font-bold text-slate-600">{n}</span>
          </div>
        ))}

        {/* The Dial */}
        <div 
          style={{ transform: `rotate(${rotation}deg)` }}
          className="absolute inset-4 rounded-full border-2 border-slate-600 bg-slate-800 transition-transform duration-200 shadow-inner flex flex-col items-center pt-2"
        >
          <div className="w-1 h-8 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
        </div>

        {/* Center Button */}
        <button 
          onClick={commitNumber}
          className="absolute inset-[35%] rounded-full bg-cyan-600 hover:bg-cyan-500 border-2 border-slate-900 shadow-lg flex items-center justify-center transition-colors active:scale-95"
        >
          <span className="text-xs font-bold text-white">SET</span>
        </button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => handleRotate('ccw')} className="p-2 bg-slate-700 hover:bg-slate-600 rounded">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
        </button>
        <div className="px-6 py-2 bg-slate-900 border border-slate-700 rounded font-orbitron text-cyan-400">
          {currentNum}
        </div>
        <button onClick={() => handleRotate('cw')} className="p-2 bg-slate-700 hover:bg-slate-600 rounded">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        </button>
      </div>

      <div className="flex gap-2">
        {target.map((_, i) => (
          <div key={i} className={`w-3 h-3 rounded-full border ${i < sequence.length ? 'bg-cyan-400' : 'bg-transparent border-slate-700'}`} />
        ))}
      </div>
    </div>
  );
};
