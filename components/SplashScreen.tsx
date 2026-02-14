
import React, { useState, useEffect } from 'react';

interface Props {
  onStart: () => void;
  hasProgress: boolean;
}

export const SplashScreen: React.FC<Props> = ({ onStart, hasProgress }) => {
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const lines = [
    "> INITIALIZING VAULT_7X CONNECTION...",
    "> BYPASSING BIOMETRIC FIREWALL...",
    "> LOADING NEURAL INTERFACE...",
    "> SCANNING HARDWARE LOCKS [12 DETECTED]",
    "> ACCESS GRANTED. WELCOME, OPERATOR."
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setTerminalLines(prev => [...prev, lines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 350);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-[100] p-6 text-center overflow-hidden">
      {/* Background Pulse */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/5 rounded-full blur-[150px] animate-pulse" />
      </div>

      {/* Screen Flicker Effect */}
      <div className="fixed inset-0 pointer-events-none z-[110] opacity-[0.03] bg-white animate-flicker" />

      <div className="relative z-10 flex flex-col items-center max-w-lg w-full">
        <div className="mb-6 inline-block px-5 py-1.5 rounded-full border border-cyan-500/20 text-[10px] font-orbitron text-cyan-500/70 tracking-[0.4em] uppercase animate-pulse">
          Security Protocol Alpha // v1.0.4
        </div>
        
        <h1 className="text-6xl md:text-8xl font-orbitron font-bold text-white mb-2 tracking-tighter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
          12 <span className="text-cyan-500">LOCKS</span>
        </h1>
        <p className="text-slate-600 font-mono text-[9px] uppercase tracking-[0.5em] mb-16 opacity-60">
          The Digital Escape Environment
        </p>

        <div className="w-full bg-slate-900/40 border border-slate-800/50 backdrop-blur-sm rounded-2xl p-8 font-mono text-left mb-16 min-h-[180px] shadow-2xl">
          {terminalLines.map((line, i) => (
            <div key={i} className="text-cyan-500/90 text-[11px] mb-2 font-bold tracking-tight animate-in fade-in slide-in-from-left-4 duration-300">
              {line}
            </div>
          ))}
          {terminalLines.length === lines.length && (
            <div className="w-2.5 h-4 bg-cyan-500 inline-block animate-pulse mt-2" />
          )}
        </div>

        <button
          onClick={onStart}
          className="group relative px-16 py-5 bg-transparent border border-cyan-500/50 overflow-hidden rounded-2xl transition-all hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.3)] active:scale-95"
        >
          <div className="absolute inset-0 bg-cyan-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          <span className="relative z-10 font-orbitron font-bold text-cyan-400 group-hover:text-slate-950 tracking-[0.4em] uppercase transition-colors duration-300">
            {hasProgress ? 'Resume Session' : 'Begin Breach'}
          </span>
        </button>

        <div className="mt-16 flex gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-[8px] text-slate-700 font-mono uppercase tracking-widest">Connection</span>
            <span className="text-[10px] text-emerald-500 font-mono uppercase font-bold tracking-tighter">Encrypted</span>
          </div>
          <div className="flex flex-col gap-1 border-l border-slate-800 pl-8">
            <span className="text-[8px] text-slate-700 font-mono uppercase tracking-widest">Protocol</span>
            <span className="text-[10px] text-cyan-500 font-mono uppercase font-bold tracking-tighter">Bypass-v7X</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes flicker {
          0% { opacity: 0.03; }
          5% { opacity: 0.08; }
          10% { opacity: 0.03; }
          15% { opacity: 0.05; }
          25% { opacity: 0.03; }
          50% { opacity: 0.07; }
          100% { opacity: 0.03; }
        }
        .animate-flicker {
          animation: flicker 4s infinite linear;
        }
      `}</style>
    </div>
  );
};
