import React from 'react';

export const Bow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 80" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 50 40 C 20 20 0 40 30 50 C 0 60 20 80 50 40" fill="currentColor" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <path d="M 50 40 C 80 20 100 40 70 50 C 100 60 80 80 50 40" fill="currentColor" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="50" cy="40" r="10" fill="currentColor" stroke="#fff" strokeWidth="2" />
  </svg>
);

export const StarSticker = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 50 5 L 61 39 L 95 39 L 67 60 L 78 95 L 50 75 L 22 95 L 33 60 L 5 39 L 39 39 Z" fill="currentColor" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

export const Cloud = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 60" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 25 50 A 15 15 0 0 1 25 20 A 20 20 0 0 1 65 15 A 18 18 0 0 1 85 45 Q 95 45 95 50 Z" fill="currentColor" />
  </svg>
);

export const Sparkle = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 50 0 C 50 40 60 50 100 50 C 60 50 50 60 50 100 C 50 60 40 50 0 50 C 40 50 50 40 50 0 Z" fill="currentColor" />
  </svg>
);

export const HeartSticker = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M 50 90 Q 50 90 20 60 Q 0 40 15 20 Q 25 5 50 25 Q 75 5 85 20 Q 100 40 80 60 Q 50 90 50 90 Z" fill="currentColor" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
  </svg>
);
