import React from 'react';

const PhenorMascot = ({ className = "w-12 h-12" }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Body */}
        <path d="M50 5 C75 5, 95 25, 95 50 C95 75, 80 95, 50 95 C20 95, 5 75, 5 50 C5 25, 25 5, 50 5 Z" fill="#FBBF24" />
        {/* Eyes */}
        <circle cx="35" cy="40" r="10" fill="white" />
        <circle cx="65" cy="40" r="10" fill="white" />
        <circle cx="35" cy="40" r="4" fill="#1E3A8A" />
        <circle cx="65" cy="40" r="4" fill="#1E3A8A" />
        {/* Smile */}
        <path d="M 35 65 Q 50 80 65 65" stroke="#1E3A8A" strokeWidth="5" strokeLinecap="round" fill="none" />
        {/* Antenna */}
        <path d="M 50 5 L 50 -5" stroke="#FBBF24" strokeWidth="6" strokeLinecap="round" />
        <circle cx="50" cy="-8" r="4" fill="#EF4444" />
        {/* Puzzle piece */}
        <rect x="15" y="60" width="20" height="20" rx="4" fill="#3B82F6" transform="rotate(-15 25 70)" />
    </svg>
);

export default PhenorMascot;
