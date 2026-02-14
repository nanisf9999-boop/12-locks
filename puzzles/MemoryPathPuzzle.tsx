
import React, { useState, useEffect, useCallback } from 'react';

interface Props {
  onUnlock: () => void;
}

export const MemoryPathPuzzle: React.FC<Props> = ({ onUnlock }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [isWatching, setIsWatching] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const [gameState, setGameState] = useState<'IDLE' | 'WATCHING' | 'PLAYING' | 'SUCCESS'>('IDLE');

  const GRID_SIZE = 9; // 3x3 grid
  const TARGET_LENGTH = 5;

  const generateSequence = () => {
    const newSeq = [];
    for (let i = 0; i < TARGET_LENGTH; i++) {
      newSeq.push(Math.floor(Math.random() * GRID_SIZE));
    }
    return newSeq;
  };

  const startPuzzle = () => {
    const newSeq = generateSequence();
    setSequence(newSeq);
    setUserSequence([]);
    setGameState('WATCHING');
    playSequence(newSeq);
  };

  const playSequence = async (seq: number[]) => {
    setIsWatching(true);
    for (let i = 0; i < seq.length; i++) {
      setActiveIndex(seq[i]);
      await new Promise(r => setTimeout(r, 600));
      setActiveIndex(null);
      await new Promise(r => setTimeout(r, 200));
    }
    setIsWatching(false);
    setGameState('PLAYING');
  };

  const handleTileClick = (index: number) => {
    if (gameState !== 'PLAYING' || isWatching) return;

    const nextUserSeq = [...userSequence, index];
    
    // Check if the click matches the sequence
    if (index !== sequence[userSequence.length]) {
      setError(true);
      setGameState('IDLE');
      setTimeout(() => {
        setError(false);
        setUserSequence([]);
      }, 1000);
      return;
    }

    setUserSequence(nextUserSeq);

    if (nextUserSeq.length === sequence.length) {
      setGameState('SUCCESS');
      setTimeout(onUnlock, 1000);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6 w-full">
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <button
            key={i}
            disabled={gameState === 'IDLE' || gameState === 'WATCHING' || gameState === 'SUCCESS'}
            onClick={() => handleTileClick(i)}
            className={`
              w-16 h-16 rounded-lg border-2 transition-all duration-200
              ${activeIndex === i ? 'bg-cyan-400 border-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.8)] scale-105' : 
                error ? 'bg-red-900/50 border-red-500 animate-shake' :
                'bg-slate-900 border-slate-700'}
              ${gameState === 'PLAYING' && !isWatching ? 'hover:border-cyan-500 cursor-pointer active:scale-95' : 'cursor-default'}
            `}
          />
        ))}
      </div>

      <div className="text-center h-8">
        {gameState === 'IDLE' && (
          <button
            onClick={startPuzzle}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full text-xs uppercase tracking-widest transition-transform hover:scale-105"
          >
            Initiate Sequence
          </button>
        )}
        {gameState === 'WATCHING' && (
          <p className="text-cyan-400 font-mono text-xs uppercase animate-pulse">Observation Protocol Active...</p>
        )}
        {gameState === 'PLAYING' && (
          <p className="text-slate-400 font-mono text-xs uppercase">
            Repeat Pattern: {userSequence.length} / {sequence.length}
          </p>
        )}
        {gameState === 'SUCCESS' && (
          <p className="text-emerald-400 font-mono text-xs uppercase animate-bounce">Neural Link Established</p>
        )}
        {error && (
          <p className="text-red-500 font-mono text-xs uppercase">Sequence Mismatch - Retry Required</p>
        )}
      </div>
    </div>
  );
};
