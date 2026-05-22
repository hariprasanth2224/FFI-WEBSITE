'use client';

import Image from 'next/image';
import { ASSETS } from '@/config/assets';

interface LogoProps {
  className?: string;
  isLightMode?: boolean; // Useful if you have a white vs dark logo
}

export const Logo = ({ className = '', isLightMode = false }: LogoProps) => {
  // If an image SRC is defined in config/assets.ts, render the Image
  if (ASSETS.logo.src) {
    return (
      <div className={`relative flex items-center justify-center w-[200px] h-[50px] overflow-hidden rounded-md ${className}`}>
        <Image
          src={ASSETS.logo.src}
          alt={ASSETS.logo.alt}
          fill
          className={`object-contain scale-[2.5] origin-center transition-all duration-300 ${
            isLightMode 
              ? 'mix-blend-screen invert grayscale contrast-200 opacity-90' 
              : 'mix-blend-multiply contrast-125'
          }`}
          priority // Prioritize loading the logo
        />
      </div>
    );
  }

  // FALLBACK: The original text-based logo if no image is provided yet
  return (
    <div className={`inline-flex items-center gap-3 text-2xl font-montserrat font-extrabold tracking-tight group ${isLightMode ? 'text-white' : 'text-white'} ${className}`}>
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white font-black shadow-glow transition-transform group-hover:scale-105">
        FF
      </span>
      <span>I</span>
    </div>
  );
};
