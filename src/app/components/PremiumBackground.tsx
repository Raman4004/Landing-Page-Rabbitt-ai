import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function PremiumBackground() {
  const { theme } = useTheme();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Mesh Gradient Base */}
      <div className={`absolute inset-0 ${theme === 'dark'
          ? 'bg-gradient-to-br from-[#0D0520] via-[#1a0b2e] to-[#0D0520]'
          : 'bg-gradient-to-br from-[#fcfdff] via-[#ffffff] to-[#f8faff]'
        }`} />

      {/* Radial Gradients */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={theme === 'dark'
          ? { opacity: 0.34 }
          : prefersReducedMotion
            ? { opacity: 0.1 }
            : { opacity: [0.08, 0.12, 0.08], x: [0, 26, 0], y: [0, 16, 0] }}
        transition={{ duration: prefersReducedMotion ? 0 : 14, repeat: theme === 'dark' ? 0 : Infinity, ease: 'easeInOut' }}
        className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[100px]"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(0, 98, 255, 0.1) 0%, transparent 72%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={theme === 'dark'
          ? { opacity: 0.28 }
          : prefersReducedMotion
            ? { opacity: 0.08 }
            : { opacity: [0.06, 0.1, 0.06], x: [0, -22, 0], y: [0, -18, 0] }}
        transition={{ duration: prefersReducedMotion ? 0 : 16, delay: prefersReducedMotion ? 0 : 0.2, repeat: theme === 'dark' ? 0 : Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(circle, rgba(79, 70, 229, 0.2) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)'
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={theme === 'dark'
          ? { opacity: 0.22 }
          : prefersReducedMotion
            ? { opacity: 0.06 }
            : { opacity: [0.05, 0.08, 0.05], x: [0, 14, 0], y: [0, -14, 0] }}
        transition={{ duration: prefersReducedMotion ? 0 : 18, delay: prefersReducedMotion ? 0 : 0.4, repeat: theme === 'dark' ? 0 : Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 left-1/3 w-[700px] h-[700px] rounded-full blur-[130px]"
        style={{
          background: theme === 'dark'
            ? 'radial-gradient(circle, rgba(96, 165, 250, 0.15) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(0, 98, 255, 0.06) 0%, transparent 70%)'
        }}
      />

      {/* Pattern Layer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: theme === 'dark' ? 0.03 : 0.05 }}
        transition={{ duration: prefersReducedMotion ? 0 : 2 }}
        className="absolute inset-0"
        style={{
          backgroundImage: theme === 'dark'
            ? 'linear-gradient(rgba(139, 92, 246, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.05) 1px, transparent 1px)'
            : 'radial-gradient(circle at 1px 1px, rgba(100,116,139,0.42) 1px, transparent 1px), linear-gradient(to right, rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.2) 1px, transparent 1px)',
          backgroundSize: theme === 'dark' ? '60px 60px' : '18px 18px, 96px 96px, 96px 96px',
        }}
      />
    </div>
  );
}
