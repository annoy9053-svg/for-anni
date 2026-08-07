import React from 'react';

interface TulipProps {
  className?: string;
  size?: number;
  color?: string;
}

export const TulipIcon: React.FC<TulipProps> = ({
  className = "w-6 h-6",
  color = "currentColor"
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Stem */}
      <path
        d="M32 38V58C32 58 31 62 28 62"
        stroke="#4A7C59"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Left Leaf */}
      <path
        d="M32 52C24 48 18 40 20 32C24 38 29 46 32 52Z"
        fill="#5C8A67"
        stroke="#4A7C59"
        strokeWidth="1.5"
      />
      {/* Right Leaf */}
      <path
        d="M32 46C40 42 46 34 44 26C40 32 35 40 32 46Z"
        fill="#5C8A67"
        stroke="#4A7C59"
        strokeWidth="1.5"
      />
      {/* Tulip Flower Petals */}
      {/* Back Petals */}
      <path
        d="M32 8C23 16 20 28 26 36C30 38 34 38 38 36C44 28 41 16 32 8Z"
        fill="#E5A3B7"
      />
      {/* Outer Left Petal */}
      <path
        d="M18 20C18 30 24 38 32 38C26 38 18 32 16 22C15 17 21 14 26 18C22 17 18 18 18 20Z"
        fill="#FF9EBB"
      />
      {/* Outer Right Petal */}
      <path
        d="M46 20C46 30 40 38 32 38C38 38 46 32 48 22C49 17 43 14 38 18C42 17 46 18 46 20Z"
        fill="#FF85A2"
      />
      {/* Center Main Petal */}
      <path
        d="M32 10C24 18 24 32 32 38C40 32 40 18 32 10Z"
        fill="#FFB6C1"
        stroke="#E8A598"
        strokeWidth="1"
      />
      {/* Highlight glow */}
      <path
        d="M32 14C29 20 28 28 32 32C32 28 33 20 32 14Z"
        fill="#FFF0F5"
        opacity="0.8"
      />
    </svg>
  );
};

export const TulipPetal: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className}>
    <path
      d="M16 2C8 10 6 22 16 30C26 22 24 10 16 2Z"
      fill="#FFB6C1"
      opacity="0.85"
    />
  </svg>
);

export const TulipDivider: React.FC<{ className?: string }> = ({ className = "my-8" }) => (
  <div className={`flex items-center justify-center gap-4 ${className}`}>
    <div className="h-[1px] w-24 sm:w-36 bg-gradient-to-r from-transparent via-[#E5A3B7] to-transparent" />
    <TulipPetal className="w-4 h-4 text-[#C5858F] animate-pulse-subtle" />
    <TulipIcon className="w-7 h-7 text-[#B76E79]" />
    <TulipPetal className="w-4 h-4 text-[#C5858F] animate-pulse-subtle" />
    <div className="h-[1px] w-24 sm:w-36 bg-gradient-to-r from-transparent via-[#E5A3B7] to-transparent" />
  </div>
);
