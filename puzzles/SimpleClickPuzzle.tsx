
import React from 'react';

export const SimpleClickPuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  return (
    <div className="flex flex-col items-center">
      <button
        onClick={onUnlock}
        className="w-32 h-32 rounded-full bg-red-600 border-8 border-red-800 shadow-[0_10px_0_#991b1b] active:translate-y-2 active:shadow-none transition-all flex items-center justify-center text-white font-black text-2xl uppercase"
      >
        PUSH
      </button>
      <p className="mt-8 text-slate-400 text-sm animate-pulse italic">Don't overthink it.</p>
    </div>
  );
};
