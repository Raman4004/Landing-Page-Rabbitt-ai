import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const baseStyles = 'px-8 py-4 rounded-xl transition-all duration-300 cursor-pointer transform relative overflow-hidden';

  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white hover:from-blue-500 hover:via-purple-500 hover:to-cyan-500 shadow-[0_0_40px_rgba(59,130,246,0.6),0_0_60px_rgba(139,92,246,0.4)] light:shadow-[0_8px_30px_rgba(59,130,246,0.25)] hover:shadow-[0_0_60px_rgba(59,130,246,0.8),0_0_90px_rgba(139,92,246,0.6)] light:hover:shadow-[0_12px_40px_rgba(59,130,246,0.35)] hover:-translate-y-1 hover:scale-105 animate-gradient animate-cosmic-pulse',
    secondary: 'bg-transparent border-2 border-white/30 light:border-blue-200 text-white light:text-blue-600 hover:border-blue-400/80 light:hover:border-blue-400 hover:bg-gradient-to-r hover:from-blue-500/15 hover:to-purple-500/15 light:hover:bg-blue-50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]'
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
