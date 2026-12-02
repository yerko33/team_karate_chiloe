import React from 'react';

interface CornerVectorProps {
  variant?: 'top-right' | 'bottom-left';
  className?: string;
}

/**
 * Geometric vector corner accent inspired by the martial-arts-wcopilot Webflow template
 * (.block-top / .block-bottom), styled in Team Chiloé's #39FF14 neon green.
 */
export const CornerVector: React.FC<CornerVectorProps> = ({
  variant = 'top-right',
  className = '',
}) => {
  if (variant === 'bottom-left') {
    return (
      <svg
        viewBox="0 0 163 123"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path d="M1 1V122H162" stroke="#39FF14" strokeOpacity="0.45" strokeWidth="1.5" />
        <path d="M15 35V108H126" stroke="#39FF14" strokeOpacity="0.25" strokeWidth="1.2" />
        <rect x="0" y="114" width="8" height="8" fill="#39FF14" />
        <circle cx="28" cy="94" r="2" fill="#39FF14" fillOpacity="0.65" />
        <circle cx="44" cy="94" r="2" fill="#39FF14" fillOpacity="0.65" />
        <circle cx="60" cy="94" r="2" fill="#39FF14" fillOpacity="0.65" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 127 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M126 95V1H1" stroke="#39FF14" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M112 68V15H30" stroke="#39FF14" strokeOpacity="0.25" strokeWidth="1.2" />
      <rect x="119" y="0" width="8" height="8" fill="#39FF14" />
      <circle cx="96" cy="28" r="2" fill="#39FF14" fillOpacity="0.65" />
      <circle cx="80" cy="28" r="2" fill="#39FF14" fillOpacity="0.65" />
      <circle cx="64" cy="28" r="2" fill="#39FF14" fillOpacity="0.65" />
    </svg>
  );
};
