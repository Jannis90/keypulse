
import React from 'react';
import { HistoryEntry } from '../types';

interface InsightsProps {
  history: HistoryEntry[];
}

const Insights: React.FC<InsightsProps> = ({ history }) => {
  const topKeys = history.slice(-100).reduce((acc, h) => {
    acc[h.key] = (acc[h.key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const mostUsed = Object.entries(topKeys).sort((a, b) => b[1] - a[1]).slice(0, 3);

  return (
    <div className="w-full bg-indigo-600/10 border border-indigo-500/30 rounded-2xl p-4 mt-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white shrink-0">
          <i className="fa-solid fa-chart-bar"></i>
        </div>
        <div>
          <h4 className="text-sm font-bold text-indigo-200">Typing Stats</h4>
          <p className="text-xs text-indigo-300/70">
            {history.length < 10
              ? "Type at least 10 keys to see stats."
              : mostUsed.length > 0
                ? `Top keys: ${mostUsed.map(([k, n]) => `${k} (${n}×)`).join(', ')}`
                : "Keep typing..."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Insights;
