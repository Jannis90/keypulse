
import React from 'react';
import { KEYBOARD_LAYOUT } from '../utils/keyboardData';
import Key from './Key';
import { KeyState } from '../types';

interface KeyboardProps {
  keyStates: Record<string, KeyState>;
}

const Keyboard: React.FC<KeyboardProps> = ({ keyStates }) => {
  return (
    <div className="w-full max-w-6xl p-6 bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-800 shadow-2xl overflow-x-auto">
      <div className="flex flex-col gap-1 min-w-[800px]">
        {KEYBOARD_LAYOUT.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center w-full">
            {row.keys.map((key) => {
              const state = keyStates[key.code];
              const isPressed = state?.isPressed || false;
              const isRecentlyUsed = (state?.count || 0) > 0;
              
              return (
                <Key 
                  key={key.code} 
                  info={key} 
                  isPressed={isPressed}
                  isRecentlyUsed={isRecentlyUsed}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Keyboard;
