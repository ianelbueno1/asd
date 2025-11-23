import React from 'react';

export const MountainArt: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 800 400" className={`${className}`} preserveAspectRatio="none">
    <path 
      d="M0 400 L200 200 L300 350 L500 50 L600 250 L800 100 L800 400 Z" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1" 
      vectorEffect="non-scaling-stroke"
    />
    <path 
      d="M100 400 L300 150 L400 300 L600 100 L800 300" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="0.5" 
      opacity="0.3"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export const PulseArt: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 400 100" className={`w-full text-white ${className}`} preserveAspectRatio="none">
    <path 
      d="M0 50 L140 50 L155 10 L170 90 L185 50 L400 50" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2"
      vectorEffect="non-scaling-stroke"
      className="animate-pulse-slow"
    />
  </svg>
);

export const VoidArt: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 200" className={`w-32 h-32 text-white ${className}`}>
    <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="1" />
    <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
  </svg>
);

export const GapArt: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 200 100" className={`w-full text-white ${className}`}>
     <line x1="0" y1="80" x2="80" y2="80" stroke="currentColor" strokeWidth="1" />
     <line x1="120" y1="20" x2="200" y2="20" stroke="currentColor" strokeWidth="1" />
     <line x1="80" y1="80" x2="120" y2="20" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
     <circle cx="80" cy="80" r="3" fill="currentColor" />
     <circle cx="120" cy="20" r="3" fill="currentColor" />
  </svg>
);

export const NoiseArt: React.FC<{ className?: string }> = ({ className }) => (
  /* Ajustado viewBox para evitar cortes verticales en la onda */
  <svg viewBox="0 -20 400 140" className={`w-full text-white ${className}`} preserveAspectRatio="none">
    <path 
        d="M0 50 Q 10 20 20 50 T 40 80 T 60 20 T 80 50 T 100 30 T 120 70 T 140 50 Q 150 10 160 90 Q 170 0 180 100 Q 190 30 200 70 T 220 40 T 240 60 T 400 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
    />
  </svg>
);

export const PeakArt: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 200 150" className={`w-full h-32 text-white ${className}`} preserveAspectRatio="none">
        {/* The climb (Resistance) */}
        <path d="M0 150 C 60 150, 80 80, 100 10" fill="none" stroke="currentColor" strokeWidth="2" />
        
        {/* The Peak (Threshold) */}
        <circle cx="100" cy="10" r="4" fill="white" />
        
        {/* The Stabilization (Integration) - flatter curve after peak */}
        <path d="M100 10 Q 130 20 200 40" fill="none" stroke="currentColor" strokeWidth="1" />
        
        {/* The Fallback (Hysteresis risk) */}
        <path d="M100 10 Q 90 80 80 140" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />
    </svg>
);