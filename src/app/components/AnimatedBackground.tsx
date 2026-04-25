import { motion } from 'motion/react';

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0F] via-[#0F0F1A] to-[#0B0B0F] light:from-[#FAFBFF] light:via-[#F0F4FF] light:to-[#FAFBFF]" />

      {/* Large animated gradient blobs - more subtle */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full opacity-40 light:opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0) 60%)',
          filter: 'blur(80px)',
          top: '-20%',
          left: '-15%',
        }}
        animate={{
          x: [0, 80, 0],
          y: [0, 100, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      <motion.div
        className="absolute w-[900px] h-[900px] rounded-full opacity-40 light:opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, rgba(139,92,246,0) 60%)',
          filter: 'blur(90px)',
          bottom: '-25%',
          right: '-20%',
        }}
        animate={{
          x: [0, -100, 0],
          y: [0, -80, 0],
          scale: [1, 1.2, 1],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-30 light:opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.2) 0%, rgba(6,182,212,0) 60%)',
          filter: 'blur(70px)',
          top: '35%',
          left: '45%',
        }}
        animate={{
          x: [0, 60, -60, 0],
          y: [0, -50, 50, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      {/* Accent blobs */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-25 light:opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(168,85,247,0) 60%)',
          filter: 'blur(60px)',
          top: '15%',
          right: '25%',
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 60, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full opacity-25 light:opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(59,130,246,0) 60%)',
          filter: 'blur(55px)',
          bottom: '25%',
          left: '20%',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: [0.45, 0, 0.55, 1],
        }}
      />

      {/* Subtle overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/50 via-transparent to-transparent light:from-white/50" />
    </div>
  );
}
