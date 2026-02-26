
import React from 'react';
import { KeyInfo } from '../types';

interface KeyProps {
  info: KeyInfo;
  isPressed: boolean;
  isRecentlyUsed: boolean;
}

const Key: React.FC<KeyProps> = ({ info, isPressed, isRecentlyUsed }) => {
  const baseStyles = "relative flex flex-col items-center justify-center rounded-md border text-[10px] md:text-xs transition-all duration-75 select-none";
  const stateStyles = isPressed 
    ? "bg-indigo-500 border-indigo-400 text-white translate-y-1 shadow-none" 
    : isRecentlyUsed 
      ? "bg-slate-700 border-slate-600 text-slate-200 key-shadow"
      : "bg-slate-800 border-slate-700 text-slate-400 key-shadow";

  const widthStyle = {
    flexGrow: info.width || 1,
    minWidth: `${(info.width || 1) * 40}px`,
    height: '48px',
  };

  return (
    <div 
      className={`${baseStyles} ${stateStyles} m-1`} 
      style={widthStyle}
    >
      {info.subLabel && (
        <span className="absolute top-1 left-2 opacity-60 text-[8px] md:text-[10px]">
          {info.subLabel}
        </span>
      )}
      <span className="font-semibold uppercase tracking-wider">
        {info.label}
      </span>
    </div>
  );
};

export default Key;
