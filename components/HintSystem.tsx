
import React, { useState } from 'react';
import { Lock } from '../types';
import { getGeminiHint } from '../services/gemini';

interface Props {
  locks: Lock[];
}

export const HintSystem: React.FC<Props> = ({ locks }) => {
  const [hint, setHint] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const triggerHint = async () => {
    if (loading) return;
    setLoading(true);
    const text = await getGeminiHint(locks);
    setHint(text);
    setLoading(false);
    
    // Auto clear hint after 8 seconds
    setTimeout(() => setHint(null), 8000);
  };

  return (
    <div className="relative">
      <button
        onClick={triggerHint}
        className="flex items-center gap-2 px-3 py-1 bg-cyan-900/30 hover:bg-cyan-900/50 border border-cyan-500/50 rounded-full transition-colors text-xs font-bold text-cyan-400"
      >
        <svg className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674a1 1 0 00.922-.606l.823-1.85a1 1 0 011.026-.644l.823-1.85A1 1 0 0015.637 11H8.363a1 1 0 00-.922.606l.823 1.85a1 1 0 011.026.644l.823-1.85A1 1 0 008.337 17z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h4" />
        </svg>
        HINT
      </button>

      {hint && (
        <div className="absolute top-10 right-0 w-64 bg-slate-900 border-2 border-cyan-500 p-4 rounded-xl shadow-2xl z-50 animate-in slide-in-from-top-4">
          <div className="flex justify-between items-start mb-2">
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest">Incoming Clue...</span>
            <button onClick={() => setHint(null)} className="text-slate-500 hover:text-white">&times;</button>
          </div>
          <p className="text-xs italic text-slate-300 leading-relaxed font-mono">
            "{hint}"
          </p>
        </div>
      )}
    </div>
  );
};
