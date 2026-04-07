import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  children: ReactNode;
}

const variants = {
  primary:
    'bg-[#7C5CFC] hover:bg-[#9B7EFD] text-white shadow-lg shadow-[#7C5CFC]/20',
  secondary:
    'bg-[#1C1F3A] hover:bg-[#252849] text-[#E8E8F0] border border-[#2A2D4A]',
  danger:
    'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20',
  ghost:
    'bg-transparent hover:bg-[#1C1F3A] text-[#8B8DA3] hover:text-[#E8E8F0]',
};

export function Button({
  variant = 'primary',
  children,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
