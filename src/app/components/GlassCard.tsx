import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <div
      className={`
        relative
        bg-[#181824]/70 light:bg-white/90
        backdrop-blur-xl rounded-2xl
        border border-white/10 light:border-blue-100
        light:shadow-[0_8px_30px_rgba(59,130,246,0.08)]
        ${hover ? 'transition-[background-color,border-color,box-shadow,transform] duration-500 hover:bg-[#1f1f30]/80 light:hover:bg-white hover:border-blue-500/40 light:hover:border-blue-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.4)] light:hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.2)]' : 'transition-colors duration-500'}
        ${className}
      `}
    >
      {hover && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-cyan-500/0 light:from-blue-50/0 light:via-blue-50/0 light:to-cyan-50/0 opacity-0 transition-opacity duration-500 group-hover:opacity-10 pointer-events-none" />
      )}
      {children}
    </div>
  );
}
