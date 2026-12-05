import React from 'react';

interface DocifyLogoProps {
  className?: string;
}

export const DocifyLogo: React.FC<DocifyLogoProps> = ({ className = 'w-7 h-7' }) => {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" rx="9" fill="#0F6E54" />
      <path
        d="M18 10.5V25.5M10.5 18H25.5"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="9.5" r="2.5" fill="#A7F3D0" />
    </svg>
  );
};
