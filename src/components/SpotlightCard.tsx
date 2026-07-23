import React, { useRef } from 'react';
import './SpotlightCard.css';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(200, 138, 131, 0.22)',
  onClick
}) => {
  const divRef = useRef<HTMLDivElement | null>(null);

  const updateCoordinates = (clientX: number, clientY: number) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    divRef.current.style.setProperty('--mouse-x', `${x}px`);
    divRef.current.style.setProperty('--mouse-y', `${y}px`);
    divRef.current.style.setProperty('--spotlight-color', spotlightColor);
  };

  const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = e => {
    updateCoordinates(e.clientX, e.clientY);
  };

  const handleTouchMove: React.TouchEventHandler<HTMLDivElement> = e => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      updateCoordinates(touch.clientX, touch.clientY);
    }
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onTouchStart={e => {
        if (e.touches.length > 0) {
          updateCoordinates(e.touches[0].clientX, e.touches[0].clientY);
        }
      }}
      onClick={onClick}
      className={`card-spotlight ${className}`}
    >
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
};

export default SpotlightCard;
