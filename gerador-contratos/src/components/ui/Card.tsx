import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-[#161830] border border-[#2A2D4A] rounded-2xl p-6 ${className}`}
    >
      {children}
    </div>
  );
}
