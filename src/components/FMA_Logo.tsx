import React from 'react';
import emblemImg from '../assets/images/fma_emblem_1787229594274.jpg';

interface LogoProps {
  variant?: 'full' | 'compact' | 'symbol' | 'horizontal';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  lightText?: boolean;
}

export const FMA_Logo: React.FC<LogoProps> = ({
  variant = 'full',
  className = '',
  size = 'md',
  lightText = true
}) => {
  const getDimensions = () => {
    switch (size) {
      case 'sm': return { width: 36, height: 36, textScale: 'text-xs', subScale: 'text-[9px]' };
      case 'md': return { width: 48, height: 48, textScale: 'text-sm', subScale: 'text-[10px]' };
      case 'lg': return { width: 64, height: 64, textScale: 'text-lg', subScale: 'text-xs' };
      case 'xl': return { width: 88, height: 88, textScale: 'text-2xl', subScale: 'text-sm' };
      default: return { width: 48, height: 48, textScale: 'text-sm', subScale: 'text-[10px]' };
    }
  };

  const dims = getDimensions();

  // Image emblem for FMA
  const RibbonIcon = (
    <img
      src={emblemImg}
      alt="FMA Logo"
      className="h-full w-auto object-contain drop-shadow-md shrink-0 mix-blend-lighten rounded-sm"
      referrerPolicy="no-referrer"
    />
  );

  return (
    <div 
      className={`inline-flex items-center justify-center ${className}`}
      style={{ height: dims.height }}
    >
      {RibbonIcon}
    </div>
  );
};
