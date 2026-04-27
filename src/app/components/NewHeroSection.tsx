import { motion } from 'motion/react';
import { TypewriterText } from './TypewriterText';
import { Sparkles } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function NewHeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const domains = [
    'Healthcare',
    'E-commerce',
    'Education',
    'Real Estate',
    'Finance',
    'Hospitality',
    'Insurance',
    'Customer Support',
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-6 pt-24 md:pt-20 pb-16 md:pb-20 scroll-mt-28" aria-labelledby="hero-heading">
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8 md:space-y-12">
        {/* Tagline - Centered with more space */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.1, ease: 'easeOut' }}
          className="flex justify-center pt-10 md:pt-14"
        >
          <div className="px-6 py-3 rounded-full bg-white/85 dark:bg-white/5 border border-blue-100 dark:border-white/10 backdrop-blur-sm">
            <p className="text-sm md:text-base text-slate-700 dark:text-gray-300 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0062ff]" aria-hidden="true" />
              Talk like a human — think like AI — act like Rabbitt
            </p>
          </div>
        </motion.div>

        {/* Main Headline with Typewriter Effect */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, delay: prefersReducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 md:space-y-5"
        >
          <h1 id="hero-heading" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r from-[#0f172a] via-[#0062ff] to-[#0ea5e9] dark:from-white dark:via-blue-300 dark:to-cyan-200 bg-clip-text text-transparent leading-[1.06] font-bold px-4 text-balance">
            Transform Conversations
          </h1>
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold px-4 min-h-[1.2em]" aria-hidden="true">
            <span className="text-slate-500 dark:text-gray-400">in </span>
            <TypewriterText
              texts={domains}
              className="bg-gradient-to-r from-[#0062ff] via-blue-500 to-cyan-500 dark:from-blue-400 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent"
              typingSpeed={120}
              deletingSpeed={60}
              pauseDuration={2500}
            />
          </div>
          <p className="sr-only">Transform conversations in healthcare, e-commerce, education, real estate, finance, hospitality, insurance, and customer support.</p>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.5, ease: 'easeOut' }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto px-4 leading-relaxed text-pretty"
        >
          AI voice agents that understand, respond, and take action—delivering human-like conversations at scale, 24/7.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.7, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 px-4"
        >
          <motion.a
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            href="#industry-selector"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 md:px-10 py-3.5 md:py-4 rounded-xl bg-[#0062ff] text-white font-semibold shadow-lg shadow-blue-700/20 hover:bg-[#0056e0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-300 text-sm md:text-base text-center"
          >
            Try Live Demo
          </motion.a>

          <motion.a
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 md:px-10 py-3.5 md:py-4 rounded-xl bg-[#0a66ff] border border-[#0a66ff] text-white font-semibold hover:bg-[#0056e0] hover:border-[#0056e0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-300 text-sm md:text-base text-center"
          >
            Get Started Free
          </motion.a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.9, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-8 pt-6 md:pt-8 text-xs md:text-sm text-slate-600 dark:text-gray-400 px-4"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-[#0062ff]" />
            <span>No credit card required</span>
          </motion.div>
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-[#0062ff]" />
            <span>Setup in 5 minutes</span>
          </motion.div>
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-[#0062ff]" />
            <span>Free 14-day trial</span>
          </motion.div>
        </motion.div>

        {/* Animated Stats Row */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 1.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto pt-8 md:pt-10"
        >
          {[
            { value: '99.9%', label: 'Uptime' },
            { value: '10M+', label: 'Conversations' },
            { value: '50+', label: 'Languages' },
            { value: '24/7', label: 'Available' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 1.3 + index * 0.1 }}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -3 }}
              className="text-center p-3.5 md:p-4 rounded-xl bg-white/80 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10"
            >
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#0062ff] to-cyan-500 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-[11px] md:text-xs text-slate-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
