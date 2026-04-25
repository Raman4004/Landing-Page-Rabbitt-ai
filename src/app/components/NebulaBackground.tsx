import { motion } from 'motion/react';

export function NebulaBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* Base gradient - Deep purple for dark, soft white for light */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D0520] via-[#1A0B3A] to-[#0D0520] light:from-white light:via-[#F8FAFC] light:to-white" />

      {/* Dark mode: Purple nebula clouds */}
      <motion.div
        className="absolute w-[1400px] h-[1400px] rounded-full dark:block light:hidden"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, rgba(124,58,237,0.1) 40%, transparent 70%)',
          filter: 'blur(150px)',
          top: '10%',
          right: '10%',
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, -80, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[1400px] h-[1400px] rounded-full dark:block light:hidden"
        style={{
          background: 'radial-gradient(circle, rgba(109,40,217,0.12) 0%, rgba(88,28,135,0.08) 40%, transparent 70%)',
          filter: 'blur(150px)',
          bottom: '10%',
          left: '10%',
        }}
        animate={{
          x: [0, -100, 0],
          y: [0, 80, 0],
          scale: [1, 1.25, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Light mode: Soft Blue/Purple nebula clouds */}
      <motion.div
        className="absolute w-[1400px] h-[1400px] rounded-full dark:hidden light:block"
        style={{
          background: 'radial-gradient(circle, rgba(147,197,253,0.12) 0%, rgba(191,219,254,0.08) 40%, transparent 70%)',
          filter: 'blur(150px)',
          top: '15%',
          right: '15%',
        }}
        animate={{
          x: [0, 80, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute w-[1400px] h-[1400px] rounded-full dark:hidden light:block"
        style={{
          background: 'radial-gradient(circle, rgba(196,181,253,0.1) 0%, rgba(221,214,254,0.06) 40%, transparent 70%)',
          filter: 'blur(150px)',
          bottom: '15%',
          left: '15%',
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0520]/60 via-transparent to-[#0D0520]/30 light:from-white/40 light:via-transparent light:to-white/20" />
    </div>
  );
}
