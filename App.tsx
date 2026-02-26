
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Keyboard from './components/Keyboard';
import HistoryLog from './components/HistoryLog';
import Insights from './components/Insights';
import { KeyState, HistoryEntry } from './types';

const App: React.FC = () => {
  const [keyStates, setKeyStates] = useState<Record<string, KeyState>>({});
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isCapturing, setIsCapturing] = useState(true);
  // Added type assertion to Object.values to fix 'unknown' type error for KeyState properties
  const activeKeysCount = (Object.values(keyStates) as KeyState[]).filter(s => s.isPressed).length;

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isCapturing) return;
    
    // Prevent default actions for keys that cause scrolling or browser behavior
    if (['ArrowUp', 'ArrowDown', 'Space', 'Tab'].includes(e.code)) {
      e.preventDefault();
    }

    setKeyStates(prev => ({
      ...prev,
      [e.code]: {
        isPressed: true,
        lastPressedAt: Date.now(),
        count: (prev[e.code]?.count || 0) + 1
      }
    }));

    const newEntry: HistoryEntry = {
      id: Math.random().toString(36).substr(2, 9),
      code: e.code,
      key: e.key,
      timestamp: Date.now()
    };

    setHistory(prev => [...prev.slice(-99), newEntry]);
  }, [isCapturing]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    setKeyStates(prev => ({
      ...prev,
      [e.code]: {
        ...prev[e.code],
        isPressed: false
      }
    }));
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const clearData = () => {
    setKeyStates({});
    setHistory([]);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-6xl flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <i className="fa-solid fa-bolt-lightning text-white text-2xl"></i>
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-white">
              KEY<span className="text-indigo-500">PULSE</span>
            </h1>
          </div>
          <p className="text-slate-400 font-medium">Professional input visualization & analysis</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Active Keys</span>
              <span className="text-xl mono font-bold text-white leading-none">{activeKeysCount}</span>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Total Inputs</span>
              <span className="text-xl mono font-bold text-indigo-400 leading-none">{history.length}</span>
            </div>
          </div>
          
          <button 
            onClick={() => setIsCapturing(!isCapturing)}
            className={`px-4 py-2 rounded-xl border font-bold text-sm transition-all flex items-center gap-2 ${
              isCapturing 
                ? 'bg-green-500/10 border-green-500/50 text-green-400' 
                : 'bg-red-500/10 border-red-500/50 text-red-400'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${isCapturing ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
            {isCapturing ? 'Capturing' : 'Paused'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-start justify-center">
        <div className="flex-1 w-full space-y-8">
          <div className="relative">
            <Keyboard keyStates={keyStates} />
            <div className="absolute -top-4 -right-4 px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-tighter shadow-lg z-10">
              QWERTY ANSI
            </div>
          </div>
          <Insights history={history} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800">
                <h3 className="text-slate-300 font-bold mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-chart-simple text-indigo-400"></i>
                  Device Feedback
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  KeyPulse connects directly to the Window event pipeline, capturing hardware scan codes 
                  from any connected HID keyboard, including integrated laptop decks, mechanical keyboards, 
                  and programmable macro pads.
                </p>
             </div>
             <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800">
                <h3 className="text-slate-300 font-bold mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-shield-halved text-indigo-400"></i>
                  Privacy Focused
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  All key logs are stored locally in your browser's memory. No keystroke data is ever uploaded 
                  to any server, except when you explicitly request a Gemini insight analysis.
                </p>
             </div>
          </div>
        </div>

        <HistoryLog history={history} onClear={clearData} />
      </main>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-slate-800 w-full max-w-6xl flex flex-col md:flex-row items-center justify-between text-slate-500 gap-4">
        <div className="text-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-700"></span>
          Build v1.0.4 • KeyPulse Engine Active
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-indigo-400 transition-colors">Documentation</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">Github</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">API Status</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
