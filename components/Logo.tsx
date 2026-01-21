
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative w-10 h-10">
        <svg viewBox="0 0 100 100" className="w-full h-full text-red-600 fill-current">
          {/* Steering Wheel Outer */}
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" fill="none" />
          {/* Coffee Cup Inside */}
          <path d="M35 40 H65 V65 Q65 75 50 75 Q35 75 35 65 Z" fill="currentColor" />
          <path d="M65 45 H72 Q75 45 75 50 V55 Q75 60 72 60 H65" stroke="currentColor" strokeWidth="3" fill="none" />
          {/* Steam */}
          <path d="M45 35 Q45 25 48 25" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M52 35 Q52 25 55 25" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </div>
      <span className="racing-font text-2xl tracking-tighter text-white">
        PIT STOP <span className="text-red-600">CAFÉ</span>
      </span>
    </div>
  );
};

export default Logo;
