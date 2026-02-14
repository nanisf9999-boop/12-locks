
import React, { useState, useEffect, useCallback } from 'react';
import { GameContainer } from './components/GameContainer';
import { SplashScreen } from './components/SplashScreen';
import { LockStatus, GameState, Lock } from './types';

const INITIAL_LOCKS: Lock[] = [
  { id: 1, type: 'SIMPLE_CLICK', status: LockStatus.LOCKED, title: "The Red Button", hint: "It just needs a gentle push." },
  { id: 2, type: 'COLOR_SEQUENCE', status: LockStatus.LOCKED, title: "Prismatic Key", hint: "Follow the rainbow: Red, Green, Blue, Yellow." },
  { id: 3, type: 'MATH_RIDDLE', status: LockStatus.LOCKED, title: "The Equation", hint: "Sum of prime numbers between 1 and 10." },
  { id: 4, type: 'MATH_RIDDLE', status: LockStatus.LOCKED, title: "Sequence Processor", hint: "Follow the doubling path: 2, 4, 8, 16, ?" },
  { id: 5, type: 'MATH_RIDDLE', status: LockStatus.LOCKED, title: "The Multiplier", hint: "Hours in a day multiplied by days in a week." },
  { id: 6, type: 'AI_RIDDLE', status: LockStatus.LOCKED, title: "Whispering Lock", hint: "It answers only to the truth of the machine." },
  { id: 7, type: 'MEMORY_PATH', status: LockStatus.LOCKED, title: "Shadow Steps", hint: "Remember the sequence of lights." },
  { id: 8, type: 'TOGGLE_LOGIC', status: LockStatus.LOCKED, title: "Circuit Breaker", hint: "Flip the switches until all lights are green." },
  { id: 9, type: 'HIDDEN_OBJECT', status: LockStatus.LOCKED, title: "The Loose Tile", hint: "Look where others ignore." },
  { id: 10, type: 'MATH_RIDDLE', status: LockStatus.LOCKED, title: "The Square Product", hint: "Twelve squared." },
  { id: 11, type: 'MATH_RIDDLE', status: LockStatus.LOCKED, title: "Division Core", hint: "One hundred divided by four." },
  { id: 12, type: 'MATH_RIDDLE', status: LockStatus.LOCKED, title: "Addition Core", hint: "Sum of forty-two and fifty-eight." },
];

const STORAGE_KEY = 'vault_7x_progress';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...parsed, selectedLockId: null };
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    }
    return {
      locks: INITIAL_LOCKS,
      inventory: [],
      isGameWon: false,
      selectedLockId: null,
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const unlockById = useCallback((id: number) => {
    setState(prev => {
      const newLocks = prev.locks.map(lock => 
        lock.id === id ? { ...lock, status: LockStatus.UNLOCKED } : lock
      );
      const allUnlocked = newLocks.every(l => l.status === LockStatus.UNLOCKED);
      return {
        ...prev,
        locks: newLocks,
        isGameWon: allUnlocked,
        selectedLockId: null
      };
    });
  }, []);

  const openPuzzle = (id: number) => {
    const lock = state.locks.find(l => l.id === id);
    if (lock && lock.status === LockStatus.LOCKED) {
      setState(prev => ({ ...prev, selectedLockId: id }));
    }
  };

  const closePuzzle = () => {
    setState(prev => ({ ...prev, selectedLockId: null }));
  };

  const resetGame = () => {
    if (window.confirm("ARE YOU SURE? THIS WILL WIP ALL ENCRYPTED DATA PROGRESS.")) {
      performReset();
    }
  };

  const performReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      locks: INITIAL_LOCKS,
      inventory: [],
      isGameWon: false,
      selectedLockId: null,
    });
    setShowSplash(true);
  };

  if (showSplash) {
    return <SplashScreen onStart={() => setShowSplash(false)} hasProgress={state.locks.some(l => l.status === LockStatus.UNLOCKED)} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-950 overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-50 opacity-5 bg-[linear-gradient(rgba(18,24,38,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] animate-scan" />
      
      <GameContainer 
        state={state} 
        onUnlock={unlockById} 
        onOpenPuzzle={openPuzzle}
        onClosePuzzle={closePuzzle}
        onReset={resetGame}
        onReplay={performReset}
      />

      <style>{`
        @keyframes scan {
          from { background-position: 0 0; }
          to { background-position: 0 100%; }
        }
        .animate-scan {
          animation: scan 10s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
