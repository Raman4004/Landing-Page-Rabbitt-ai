import { motion } from 'motion/react';

interface HeroSectionProps {
  onTryDemo: () => void;
}

export function HeroSection({ onTryDemo }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 60 }}
          className="text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r from-white via-purple-200 to-white light:from-[#D97706] light:via-[#F59E0B] light:to-[#D97706] bg-clip-text text-transparent leading-[1.15] tracking-tight"
          style={{ fontWeight: 700 }}
        >
          Transform Conversations<br />Into Revenue
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-gray-300 light:text-[#D4A574] max-w-2xl mx-auto"
        >
          AI voice agents that understand, respond, and take action—delivering human-like conversations at scale, 24/7.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6"
        >
          <button
            onClick={onTryDemo}
            className="group relative px-9 py-4 rounded-xl bg-[#050e21] dark:bg-[#0062ff] border border-[#050e21] dark:border-[#0062ff] text-white text-base font-semibold shadow-[0_14px_28px_rgba(5,14,33,0.28)] dark:shadow-[0_14px_28px_rgba(0,98,255,0.32)] hover:bg-[#0a1a3a] hover:border-[#0a1a3a] dark:hover:bg-[#0056e0] dark:hover:border-[#0056e0] hover:scale-105 transition-all duration-300"
          >
            Try Live Demo
          </button>

          <button className="px-9 py-4 rounded-xl bg-[#050e21] dark:bg-[#0062ff] border border-[#050e21] dark:border-[#0062ff] text-white text-base font-semibold hover:bg-[#0a1a3a] hover:border-[#0a1a3a] dark:hover:bg-[#0056e0] dark:hover:border-[#0056e0] transition-all duration-300 hover:scale-105">
            Get Started
          </button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-6 pt-8 text-sm text-gray-400 light:text-[#D4A574]"
        >
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#050e21]" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#050e21]" />
            <span>Setup in 5 minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#050e21]" />
            <span>14-day trial</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
