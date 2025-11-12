
import React from 'react';

const SVGWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <svg className="w-8 h-8 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        {children}
    </svg>
);

export const UpArrow = () => (
    <SVGWrapper>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
    </SVGWrapper>
);

export const DownArrow = () => (
    <SVGWrapper>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
    </SVGWrapper>
);

export const LeftArrow = () => (
    <SVGWrapper>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
    </SVGWrapper>
);

export const RightArrow = () => (
    <SVGWrapper>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
    </SVGWrapper>
);
