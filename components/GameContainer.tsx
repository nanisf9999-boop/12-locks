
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
}

export const GameContainer: React.FC<Props> = ({ state, onUnlock, onOpenPuzzle, onClosePuzzle, onReset }) => {
  const [showVictory, setShowVictory] = useState(false);

  React.useEffect(() => {
    if (state.isGameWon) {
      setShowVictory(true);
    }
  }, [state.isGameWon]);

  return (
    <div className="relative w-full max-w-4xl bg-slate-900 border-4 border-slate-700 rounded-3xl shadow-2xl overflow-hidden aspect-[4/3] flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 p-4 border-b-2 border-slate-700 flex justify-between items-center">
        <h1 className="text-2xl font-orbitron font-bold text-cyan-400 uppercase tracking-widest">
          12 Locks: Vault 7-X
        </h1>
        <div className="flex gap-4 items-center">
          <HintSystem locks={state.locks} />
          <button 
            onClick={onReset}
            className="text-slate-400 hover:text-white transition-colors text-xs uppercase"
          >
            Restart
          </button>
        </div>
      </div>

      {/* Main Vault Area */}
      <div className="flex-1 relative p-8 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <div className="w-96 h-96 border-8 border-cyan-500 rounded-full animate-pulse" />
        </div>
        
        <LockGrid locks={state.locks} onOpen={onOpenPuzzle} />
      </div>

      {/* Footer / Status */}
      <div className="bg-slate-800 p-3 text-center border-t-2 border-slate-700">
        <p className="text-slate-400 font-mono text-sm">
          UNLOCKED: {state.locks.filter(l => l.status === 'UNLOCKED').length} / 12
        </p>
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
        <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-50 p-10 text-center">
          <h2 className="text-6xl font-orbitron font-bold text-yellow-400 mb-4 animate-bounce">VAULT BREACHED</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-md">
            Congratulations, Master Infiltrator. All 12 security protocols have been bypassed.
          </p>
          <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(250,204,21,0.5)]">
            <svg className="w-16 h-16 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zM7 7a3 3 0 116 0v2H7V7z" />
            </svg>
          </div>
          <button 
            onClick={() => { setShowVictory(false); onReset(); }}
            className="mt-12 px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold uppercase transition-transform hover:scale-105"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};
