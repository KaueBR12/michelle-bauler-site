import React from 'react';
import { Camera } from 'lucide-react';

interface ImageBadgeProps {
  src: string;
  alt: string;
  className?: string;
  badgePosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  badgeText?: string;
}

export const ImageBadge: React.FC<ImageBadgeProps> = ({
  src,
  alt,
  className = '',
  badgePosition = 'top-right',
  badgeText = 'Fotos Ilustrativas'
}) => {
  const positionClasses = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-left': 'bottom-3 left-3',
    'bottom-right': 'bottom-3 right-3',
  };

  return (
    <div className={`relative overflow-hidden group ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      
      {/* Badge Overlay */}
      <div className={`absolute ${positionClasses[badgePosition]} z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-brand-rose/20 text-brand-dark text-xs font-medium shadow-sm transition-opacity duration-300`}>
        <Camera className="w-3.5 h-3.5 text-brand-rose-dark" />
        <span>{badgeText}</span>
      </div>
    </div>
  );
};
