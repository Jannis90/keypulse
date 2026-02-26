
import React from 'react';
import { HistoryEntry } from '../types';

interface HistoryLogProps {
  history: HistoryEntry[];
  onClear: () => void;
}

const HistoryLog: React.FC<HistoryLogProps> = ({ history, onClear }) => {
  return (
    <div className="w-full lg:w-80 bg-slate-900/80 rounded-2xl border border-slate-800 p-4 flex flex-col h-[500px]">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
        <h3 className="font-bold text-slate-200 flex items-center gap-2">
          <i className="fa-solid fa-clock-rotate-left text-indigo-400"></i>
          History
        </h3>
        <button 
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-red-400 transition-colors"
        >
          Clear
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-2 opacity-50">
            <i className="fa-solid fa-keyboard text-3xl"></i>
            <p className="text-sm">Start typing...</p>
          </div>
        ) : (
          history.map((entry) => (
            <div 
              key={entry.id} 
              className="flex items-center justify-between bg-slate-800/50 p-2 rounded-lg border border-slate-700/50 group animate-in fade-in slide-in-from-right-4 duration-300"
            >
              <div className="flex items-center gap-3">
                <span className="mono text-xs text-indigo-400 font-bold bg-indigo-500/10 px-2 py-1 rounded">
                  {entry.key === " " ? "Space" : entry.key}
                </span>
                <span className="text-[10px] text-slate-500">
                  {entry.code}
                </span>
              </div>
              <span className="text-[10px] text-slate-600 mono">
                {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
            </div>
          )).reverse()
        )}
      </div>
    </div>
  );
};

export default HistoryLog;
