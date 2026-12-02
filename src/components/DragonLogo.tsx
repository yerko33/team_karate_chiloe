import React from 'react';

interface DragonLogoProps {
  className?: string;
}

export const DragonLogo: React.FC<DragonLogoProps> = ({ className = 'w-9 h-9' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Escudo institucional */}
      <path
        d="M24 3L6 9.5V23.2C6 34.4 13.7 42.9 24 45.5C34.3 42.9 42 34.4 42 23.2V9.5L24 3Z"
        fill="#141816"
        stroke="#39FF14"
        strokeWidth="2"
      />
      {/* Contorno interior sutil */}
      <path
        d="M24 6.5L9.5 11.7V22.9C9.5 32.1 15.7 39.2 24 41.5C32.3 39.2 38.5 32.1 38.5 22.9V11.7L24 6.5Z"
        stroke="#27322B"
        strokeWidth="1"
      />
      {/* Dragón estilizado geométrico */}
      <path
        d="M29.8 14.5L24.5 13L18.2 16.5L15.5 22L18 26.5L23.5 25L20.5 29.5L16.5 31L19.5 34.5L26 33.5L31.5 28L30 22.5L25 21.5L28 18.5L32.5 17.8L29.8 14.5Z"
        fill="#39FF14"
      />
      {/* Ojo del dragón */}
      <circle cx="26.3" cy="16.2" r="1.1" fill="#0A0C0B" />
    </svg>
  );
};
