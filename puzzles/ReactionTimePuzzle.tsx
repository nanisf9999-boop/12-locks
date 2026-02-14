
import React, { useState, useEffect, useRef } from 'react';

export const ReactionTimePuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [pos, setPos] = useState(0);
  const [direction, setDirection] = useState(1);
  const [active, setActive] = useState(true);
  const [success, setSuccess] = useState(false);
  const requestRef = useRef<number>(null);

  const speed = 4;
  const targetStart = 45;
  const targetWidth = 10;

  useEffect(() => {
    if (!active) return;

    const animate = () => {
      setPos(prev => {
        let next = prev + direction * speed;
        if (next >= 100 || next <= 0) {
          setDirection(d => -d);
        }
        return next;
      });
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [active, direction]);

  const handleStop = () => {
    if (!active) return;
    setActive(false);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);

    if (pos >= targetStart && pos <= targetStart + targetWidth) {
      setSuccess(true);
      setTimeout(onUnlock, 1000);
    } else {
      setTimeout(() => {
        setPos(0);
        setDirection(1);
        setActive(true);
      }, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-12 w-full">
      <div className="relative w-full h-8 bg-slate-900 rounded-full border border-slate-700 overflow-hidden">
        {/* Target Zone */}
        <div 
          style={{ left: `${targetStart}%`, width: `${targetWidth}%` }}
          className="absolute inset-y-0 bg-emerald-500/30 border-x border-emerald-500/50"
        />
        
        {/* Moving Bar */}
        <div 
          style={{ left: `${pos}%` }}
          className={`absolute inset-y-0 w-1 rounded-full shadow-[0_0_10px_currentColor] transition-colors
            ${!active ? (success ? 'bg-emerald-400' : 'bg-red-500') : 'bg-cyan-400'}
          `}
        />
      </div>

      <button
        onClick={handleStop}
        disabled={!active}
        className={`
          w-24 h-24 rounded-full border-4 flex items-center justify-center font-orbitron font-bold transition-all
          ${!active ? 'bg-slate-800 border-slate-700 text-slate-500' : 'bg-cyan-600 hover:bg-cyan-500 border-cyan-400 text-white shadow-lg active:scale-95'}
        `}
      >
        {active ? 'STOP' : (success ? '✓' : '✗')}
      </button>

      <p className="text-[10px] font-mono text-slate-500 uppercase animate-pulse">
        Kinetic Override: Temporal synchronization required at mid-point.
      </p>
    </div>
  );
};
