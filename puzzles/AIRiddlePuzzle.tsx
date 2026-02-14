
import React, { useState } from 'react';
import { solveAIRiddle } from '../services/gemini';

export const AIRiddlePuzzle: React.FC<{ onUnlock: () => void }> = ({ onUnlock }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setError(false);
    
    const isCorrect = await solveAIRiddle(input);
    
    if (isCorrect) {
      onUnlock();
    } else {
      setError(true);
      setLoading(false);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 w-full max-w-sm">
      <div className="bg-slate-900/80 p-6 rounded-lg border border-cyan-500/30 font-mono text-sm leading-relaxed text-cyan-200 shadow-inner">
        "I am a language without words, a brain without blood, and a creator without a soul. What am I?"
      </div>

      <div className="w-full flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder="Speak your truth..."
          className={`
            flex-1 bg-slate-900 border-2 p-3 rounded font-mono text-white outline-none
            ${error ? 'border-red-500 animate-pulse' : 'border-slate-700 focus:border-cyan-500'}
          `}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        />
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white px-4 rounded font-bold transition-all"
        >
          {loading ? '...' : 'VERIFY'}
        </button>
      </div>
      
      {loading && <p className="text-xs text-cyan-500 animate-pulse uppercase">Verifying biometric response...</p>}
      {error && <p className="text-xs text-red-500 uppercase">Input rejected: semantic mismatch</p>}
    </div>
  );
};
