
import React from 'react';
import { Lock, LockStatus } from '../types';

interface Props {
  locks: Lock[];
  onOpen: (id: number) => void;
}

export const LockGrid: React.FC<Props> = ({ locks, onOpen }) => {
  return (
    <div className="grid grid-cols-4 grid-rows-3 gap-6 h-full">
      {locks.map((lock) => (
        <button
          key={lock.id}
          onClick={() => onOpen(lock.id)}
          disabled={lock.status === LockStatus.UNLOCKED}
          className={`
            relative group flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300
            ${lock.status === LockStatus.UNLOCKED 
              ? 'bg-slate-800/50 border-emerald-500/50 grayscale' 
              : 'bg-slate-800 border-slate-600 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:-translate-y-1'}
          `}
        >
          <div className={`
            mb-2 p-3 rounded-full 
            ${lock.status === LockStatus.UNLOCKED ? 'bg-emerald-900/30' : 'bg-slate-700 group-hover:bg-cyan-900/30'}
          `}>
            {lock.status === LockStatus.UNLOCKED ? (
              <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
            ) : (
              <svg className="w-8 h-8 text-slate-400 group-hover:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            )}
          </div>
          <span className={`text-[10px] uppercase font-bold tracking-widest ${lock.status === LockStatus.UNLOCKED ? 'text-emerald-500' : 'text-slate-400 group-hover:text-cyan-400'}`}>
            Lock {lock.id}
          </span>
          
          {/* Status Light */}
          <div className={`
            absolute top-2 right-2 w-2 h-2 rounded-full
            ${lock.status === LockStatus.UNLOCKED ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]'}
          `} />
        </button>
      ))}
    </div>
  );
};
