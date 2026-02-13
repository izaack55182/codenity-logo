import React from 'react';

interface CodenityLogoProps {
  className?: string;
  size?: number;
}

export const CodenityLogo: React.FC<CodenityLogoProps> = ({ 
  className = "w-16 h-16", 
  size 
}) => {
  const sizeStyle = size ? { width: size, height: size } : undefined;
  
  return (
    <svg 
      className={className}
      style={sizeStyle}
      viewBox="0 0 80 80" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none"
    >
      <path 
        d="M 60 20 L 30 50" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        opacity="1"
      />
      <path 
        d="M 50 50 L 20 80" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        opacity="0.6"
      />
      <path 
        d="M 50 40 L 40 50" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round" 
        opacity="0.4"
      />
    </svg>
  );
};

export default CodenityLogo;
