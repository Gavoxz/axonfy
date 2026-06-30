'use client';

import { memo } from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card = memo(function Card({ children, className = '', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-[#0A0A0A] border border-white/[0.06] rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
});
