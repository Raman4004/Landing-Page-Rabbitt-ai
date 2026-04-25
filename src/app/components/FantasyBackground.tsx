import { motion } from 'motion/react';

export function FantasyBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0F] via-[#0F0F1A] to-[#0B0B0F] light:from-[#FAFBFF] light:via-[#F0F4FF] light:to-[#FAFBFF]" />

      {/* Magical gradient waves */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.2) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.2) 0%, transparent 50%)',
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Space nebula effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 20% 30%, rgba(59,130,246,0.15) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(139,92,246,0.15) 0%, transparent 40%), radial-gradient(circle at 50% 50%, rgba(6,182,212,0.1) 0%, transparent 50%)',
          filter: 'blur(60px)',
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Floating orbs - Large */}
      <motion.div
        className="absolute w-[900px] h-[900px] rounded-full opacity-30 light:opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, rgba(59,130,246,0.1) 40%, transparent 70%)',
          filter: 'blur(100px)',
          top: '-20%',
          left: '-15%',
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 120, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      <motion.div
        className="absolute w-[1000px] h-[1000px] rounded-full opacity-35 light:opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(139,92,246,0.15) 40%, transparent 70%)',
          filter: 'blur(110px)',
          bottom: '-25%',
          right: '-20%',
        }}
        animate={{
          x: [0, -120, 0],
          y: [0, -100, 0],
          scale: [1, 1.25, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      {/* Accent magical orbs */}
      <motion.div
        className="absolute w-[700px] h-[700px] rounded-full opacity-25 light:opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(6,182,212,0.1) 40%, transparent 70%)',
          filter: 'blur(90px)',
          top: '40%',
          left: '50%',
        }}
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -70, 70, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 light:opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, rgba(168,85,247,0.08) 40%, transparent 70%)',
          filter: 'blur(80px)',
          top: '10%',
          right: '15%',
        }}
        animate={{
          x: [0, -60, 0],
          y: [0, 90, 0],
          scale: [1, 1.18, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      <motion.div
        className="absolute w-[550px] h-[550px] rounded-full opacity-20 light:opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, rgba(236,72,153,0.05) 40%, transparent 70%)',
          filter: 'blur(75px)',
          bottom: '20%',
          left: '10%',
        }}
        animate={{
          x: [0, 70, 0],
          y: [0, -80, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      {/* Shimmer effect lines */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(59,130,246,0.1) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '200% 0%'],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Radial glow spots */}
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-blue-500/5 light:bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-500/5 light:bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 right-1/3 w-56 h-56 bg-cyan-500/5 light:bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/60 via-transparent to-transparent light:from-white/60" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] light:opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
}
