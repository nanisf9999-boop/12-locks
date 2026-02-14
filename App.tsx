
import React, { useState, useEffect, useCallback } from 'react';
import { GameContainer } from './components/GameContainer';
import { LockStatus, GameState, Lock, PuzzleType } from './types';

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
  { id: 10, type: 'COMBINATION_DIAL', status: LockStatus.LOCKED, title: "Master Dial", hint: "Clockwise to 12, Counter-clockwise to 6." },
  { id: 11, type: 'SHAPE_FIT', status: LockStatus.LOCKED, title: "Geometry Lock", hint: "Square peg, square hole." },
  { id: 12, type: 'REACTION_TIME', status: LockStatus.LOCKED, title: "The Quick Lock", hint: "Patience... and then speed." },
];

const App: React.FC = () => {
  const [state, setState] = useState<GameState>({
    locks: INITIAL_LOCKS,
    inventory: [],
    isGameWon: false,
    selectedLockId: null,
  });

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
    setState({
      locks: INITIAL_LOCKS,
      inventory: [],
      isGameWon: false,
      selectedLockId: null,
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <GameContainer 
        state={state} 
        onUnlock={unlockById} 
        onOpenPuzzle={openPuzzle}
        onClosePuzzle={closePuzzle}
        onReset={resetGame}
      />
    </div>
  );
};

export default App;
