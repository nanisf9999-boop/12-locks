
import React, { useState } from 'react';
import { GameState } from '../types';
import { LockGrid } from './LockGrid';
import { PuzzleOverlay } from './PuzzleOverlay';
import { HintSystem } from './HintSystem';

interface Props {
  state: GameState;
  onUnlock: (id: number) => void;
  onOpenPuzzle: (id: number) => void;
  onClosePuzzle: () => void;
  onReset: () => void;
  onReplay: () => void;
}

export const GameContainer: React.FC<Props> = ({ state, onUnlock, onOpenPuzzle, onClosePuzzle, onReset, onReplay }) => {
  const [showVictory, setShowVictory] = useState(false);

  React.useEffect(() => {
    if (state.isGameWon) {
      const timer = setTimeout(() => setShowVictory(true), 1200);
      return () => clearTimeout(timer);
    } else {
      setShowVictory(false);
    }
  }, [state.isGameWon]);

  return (
    <div className="relative w-full max-w-4xl bg-slate-900 border-2 border-slate-700 md:rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.6)] overflow-hidden aspect-[4/3] flex flex-col transition-all duration-500 animate-in fade-in zoom-in-95">
      {/* Header */}
      <div className="bg-slate-800/90 backdrop-blur-xl p-4 border-b border-slate-700 flex justify-between items-center z-20">
        <div className="flex flex-col">
          <h1 className="text-lg md:text-xl font-orbitron font-bold text-cyan-400 uppercase tracking-[0.2em] drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
            Vault 7-X
          </h1>
          <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Neural Link: Active // Sector 09</span>
        </div>
        <div className="flex gap-4 items-center">
          <HintSystem locks={state.locks} />
          <button 
            onClick={onReset}
            className="px-4 py-1.5 bg-red-950/20 hover:bg-red-500/20 border border-red-500/30 text-red-500 rounded-full transition-all text-[10px] uppercase font-bold tracking-widest active:scale-95"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Vault Area */}
      <div className="flex-1 relative p-4 md:p-8 bg-slate-950 overflow-hidden">
        {/* Animated Background Decor */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none overflow-hidden">
          <div className="w-[140%] h-[140%] bg-[radial-gradient(circle,rgba(34,211,238,0.1)_0%,rgba(15,23,42,0)_70%)] animate-pulse" />
          <div className="absolute w-[800px] h-[800px] border border-cyan-500/10 rounded-full animate-[spin_80s_linear_infinite]" />
          <div className="absolute w-[500px] h-[500px] border-2 border-dashed border-cyan-500/5 rounded-full animate-[spin_50s_linear_infinite_reverse]" />
        </div>
        
        <div className="relative z-10 h-full">
          <LockGrid locks={state.locks} onOpen={onOpenPuzzle} />
        </div>
      </div>

      {/* Footer / Status */}
      <div className="bg-slate-800/90 backdrop-blur-xl p-3 px-6 flex justify-between items-center border-t border-slate-700 z-20">
        <div className="flex items-center gap-6">
          <div className="flex gap-1.5">
            {state.locks.map(l => (
              <div 
                key={l.id} 
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  l.status === 'UNLOCKED' 
                    ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]' 
                    : 'bg-slate-800 border border-slate-700'
                }`} 
              />
            ))}
          </div>
          <p className="text-slate-400 font-mono text-[10px] uppercase tracking-[0.2em]">
            Decryption: <span className="text-cyan-400 font-bold">{Math.round((state.locks.filter(l => l.status === 'UNLOCKED').length / 12) * 100)}%</span>
          </p>
        </div>
        <div className="hidden md:block text-[9px] font-mono text-slate-500 uppercase tracking-widest">
          Secure Tunnel established // No Leaks Detected
        </div>
      </div>

      {/* Puzzle Modal */}
      {state.selectedLockId && (
        <PuzzleOverlay 
          lock={state.locks.find(l => l.id === state.selectedLockId)!} 
          onUnlock={() => onUnlock(state.selectedLockId!)}
          onClose={onClosePuzzle}
        />
      )}

      {/* Victory Modal */}
      {showVictory && (
        <div className="absolute inset-0 bg-slate-950/98 flex flex-col items-center justify-center z-[60] p-10 text-center animate-in fade-in duration-1000">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse" />
          </div>

          <div className="relative z-10 space-y-8 max-w-lg">
            <div className="inline-block px-5 py-1.5 rounded-full border border-emerald-500/40 text-[10px] font-orbitron text-emerald-400 tracking-[0.4em] uppercase mb-4 animate-pulse">
              System Breach Successful
            </div>
            
            <h2 className="text-6xl md:text-8xl font-orbitron font-bold text-white mb-2 tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              VAULT <span className="text-emerald-500">OPEN</span>
            </h2>
            
            <p className="text-slate-400 font-mono text-xs uppercase tracking-widest leading-loose max-w-sm mx-auto opacity-80">
              Biometric signature confirmed. Hardware interlocks disengaged. 12/12 layers decrypted. 
              <br/>
              <span className="text-emerald-500/60 mt-2 block">Welcome to the core.</span>
            </p>

            <div className="pt-8 flex flex-col items-center">
              <button 
                onClick={onReplay}
                className="group relative px-20 py-5 bg-emerald-600 hover:bg-emerald-500 rounded-2xl transition-all shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.6)] active:scale-95"
              >
                <span className="relative z-10 font-orbitron font-bold text-white tracking-[0.3em] uppercase">
                  Reset Terminal
                </span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              </button>
              
              <p className="mt-8 text-[9px] font-mono text-slate-700 uppercase tracking-[0.4em]">
                Master Key Systems // End Transmission
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
