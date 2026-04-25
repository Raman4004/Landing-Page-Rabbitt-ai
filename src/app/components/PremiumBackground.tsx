import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';

export function PremiumBackground() {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Mesh Gradient Base */}
      <div className={`absolute inset-0 ${
        theme === 'dark' 
          ? 'bg-gradient-to-br from-[#0D0520] via-[#1a0b2e] to-[#0D0520]' 
          : 'bg-gradient-to-br from-white via-blue-50/30 to-white'
      }`} />

      {/* Radial Gradients */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: theme === 'dark' ? 0.4 : 0.2 }}
        transition={{ duration: 1 }}
        className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[100px]"
        style={{
          background: theme === 'dark' 
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: theme === 'dark' ? 0.3 : 0.15 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(circle, rgba(79, 70, 229, 0.2) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(147, 197, 253, 0.1) 0%, transparent 70%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: theme === 'dark' ? 0.25 : 0.1 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute bottom-1/4 left-1/3 w-[700px] h-[700px] rounded-full blur-[130px]"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(circle, rgba(96, 165, 250, 0.15) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(96, 165, 250, 0.08) 0%, transparent 70%)'
        }}
      />

      {/* Animated Grid Pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: theme === 'dark' ? 0.03 : 0.02 }}
        transition={{ duration: 2 }}
        className="absolute inset-0"
        style={{
          backgroundImage: theme === 'dark'
            ? 'linear-gradient(rgba(139, 92, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.05) 1px, transparent 1px)'
            : 'linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Smooth Flowing Lines */}
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: theme === 'dark' ? 0.06 : 0.03 }}>
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme === 'dark' ? '#8b5cf6' : '#3b82f6'} stopOpacity="0.3" />
            <stop offset="50%" stopColor={theme === 'dark' ? '#6366f1' : '#60a5fa'} stopOpacity="0.1" />
            <stop offset="100%" stopColor={theme === 'dark' ? '#3b82f6' : '#93c5fd'} stopOpacity="0.3" />
          </linearGradient>
        </defs>
        
        {/* Flowing curves */}
        <motion.path
          d="M0,300 Q400,200 800,300 T1600,300"
          stroke="url(#line-gradient)"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        <motion.path
          d="M0,500 Q500,400 1000,500 T2000,500"
          stroke="url(#line-gradient)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.path
          d="M200,100 Q600,50 1000,100 T1800,100"
          stroke="url(#line-gradient)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 5, ease: "easeInOut", delay: 1 }}
        />
      </svg>

      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  );
}
