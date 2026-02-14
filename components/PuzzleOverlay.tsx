
import React, { useState } from 'react';
import { Lock } from '../types';
import { SimpleClickPuzzle } from '../puzzles/SimpleClickPuzzle';
import { ColorSequencePuzzle } from '../puzzles/ColorSequencePuzzle';
import { MathRiddlePuzzle } from '../puzzles/MathRiddlePuzzle';
import { PatternGridPuzzle } from '../puzzles/PatternGridPuzzle';
import { SliderSyncPuzzle } from '../puzzles/SliderSyncPuzzle';
import { AIRiddlePuzzle } from '../puzzles/AIRiddlePuzzle';
import { MemoryPathPuzzle } from '../puzzles/MemoryPathPuzzle';
import { HiddenObjectPuzzle } from '../puzzles/HiddenObjectPuzzle';
import { ToggleLogicPuzzle } from '../puzzles/ToggleLogicPuzzle';
import { CombinationDialPuzzle } from '../puzzles/CombinationDialPuzzle';
import { ReactionTimePuzzle } from '../puzzles/ReactionTimePuzzle';

interface Props {
  lock: Lock;
  onUnlock: () => void;
  onClose: () => void;
}

export const PuzzleOverlay: React.FC<Props> = ({ lock, onUnlock, onClose }) => {
  const renderPuzzle = () => {
    switch (lock.type) {
      case 'SIMPLE_CLICK':
        return <SimpleClickPuzzle onUnlock={onUnlock} />;
      case 'COLOR_SEQUENCE':
        return <ColorSequencePuzzle onUnlock={onUnlock} />;
      case 'MATH_RIDDLE':
        return <MathRiddlePuzzle lock={lock} onUnlock={onUnlock} />;
      case 'PATTERN_GRID':
        return <PatternGridPuzzle onUnlock={onUnlock} />;
      case 'SLIDER_SYNC':
        return <SliderSyncPuzzle onUnlock={onUnlock} />;
      case 'AI_RIDDLE':
        return <AIRiddlePuzzle onUnlock={onUnlock} />;
      case 'MEMORY_PATH':
        return <MemoryPathPuzzle onUnlock={onUnlock} />;
      case 'HIDDEN_OBJECT':
        return <HiddenObjectPuzzle onUnlock={onUnlock} />;
      case 'TOGGLE_LOGIC':
        return <ToggleLogicPuzzle onUnlock={onUnlock} />;
      case 'COMBINATION_DIAL':
        return <CombinationDialPuzzle onUnlock={onUnlock} />;
      case 'REACTION_TIME':
        return <ReactionTimePuzzle onUnlock={onUnlock} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center space-y-4">
            <p className="text-slate-400 italic">This is a complex mechanism ({lock.type})...</p>
            <button 
              onClick={onUnlock}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded text-xs"
            >
              Simulate Logic Bridge
            </button>
          </div>
        );
    }
  };

  return (
    <div className="absolute inset-0 z-40 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-8">
      <div className="w-full max-w-lg bg-slate-800 border-2 border-cyan-500/50 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="flex justify-between items-center bg-slate-900 px-6 py-4 border-b border-slate-700">
          <div>
            <h3 className="text-cyan-400 font-orbitron font-bold uppercase text-sm tracking-wider">Protocol {lock.id}</h3>
            <h2 className="text-white font-bold">{lock.title}</h2>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 min-h-[300px] flex items-center justify-center">
          {renderPuzzle()}
        </div>

        {/* Footer */}
        <div className="bg-slate-900/50 px-6 py-3 border-t border-slate-700">
          <p className="text-slate-500 text-[10px] uppercase font-mono tracking-tighter">
            System status: analyzing pattern... manual override active
          </p>
        </div>
      </div>
    </div>
  );
};