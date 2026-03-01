import React from 'react';

export const WaveDivider = ({ topColor, bottomColor }) => (
    <svg className="w-full block" style={{ backgroundColor: bottomColor }} viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path fill={topColor} fillOpacity="1" d="M0,64L60,69.3C120,75,240,85,360,74.7C480,64,600,32,720,26.7C840,21,960,43,1080,53.3C1200,64,1320,64,1380,64L1440,64L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path>
    </svg>
);

export const Button = ({ children, variant = "primary", className = "", onClick, icon: Icon, type = "button" }) => {
    const baseStyle = "inline-flex items-center justify-center font-bold rounded-full transition-all duration-200 transform active:translate-y-1 active:shadow-none cursor-pointer";
    const variants = {
        primary: "bg-blue-600 text-white shadow-[0_4px_0_#1E3A8A] hover:bg-blue-500 px-8 py-4 text-lg",
        secondary: "bg-yellow-400 text-blue-900 shadow-[0_4px_0_#B45309] hover:bg-yellow-300 px-8 py-4 text-lg",
        outline: "bg-white text-blue-900 border-2 border-blue-900 shadow-[0_4px_0_#1E3A8A] hover:bg-gray-50 px-6 py-3",
        nav: "bg-transparent text-gray-700 hover:text-blue-600 px-4 py-2 hover:bg-blue-50 rounded-xl"
    };

    return (
        <button type={type} onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
            {children}
            {Icon && <Icon className="ml-2 w-5 h-5" />}
        </button>
    );
};

export const BookIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
);
