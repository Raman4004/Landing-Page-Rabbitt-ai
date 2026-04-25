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
            className="group relative px-9 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 light:from-orange-500 light:via-amber-500 light:to-orange-500 text-white text-base font-semibold shadow-[0_0_30px_rgba(168,85,247,0.5)] light:shadow-[0_4px_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_50px_rgba(168,85,247,0.8)] light:hover:shadow-[0_8px_30px_rgba(249,115,22,0.6)] hover:scale-105 transition-all duration-300"
          >
            Try Live Demo
          </button>

          <button className="px-9 py-4 rounded-xl bg-transparent border-2 border-white/30 light:border-orange-400/50 text-white light:text-orange-200 text-base font-semibold hover:bg-white/5 light:hover:bg-orange-500/10 hover:border-white/50 light:hover:border-orange-400 backdrop-blur-sm transition-all duration-300 hover:scale-105">
            Get Started Free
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
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 light:bg-orange-400" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 light:bg-orange-400" />
            <span>Setup in 5 minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 light:bg-orange-400" />
            <span>Free 14-day trial</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
