import { motion } from 'motion/react';
import { TypewriterText } from './TypewriterText';
import { Sparkles } from 'lucide-react';

export function NewHeroSection() {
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
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-6 pt-32 md:pt-24 pb-20">
      <div className="relative z-10 max-w-7xl mx-auto text-center space-y-10 md:space-y-14">
        {/* Tagline - Centered with more space */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex justify-center pt-8 md:pt-12"
        >
          <div className="px-8 py-4 rounded-full bg-white/5 light:bg-blue-50/80 border border-white/10 light:border-blue-200 backdrop-blur-sm">
            <p className="text-base md:text-lg text-gray-300 light:text-blue-700 font-medium flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400 light:text-blue-600" />
              Talk like a human — think like AI — act like Rabbitt
            </p>
          </div>
        </motion.div>

        {/* Main Headline with Typewriter Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl bg-gradient-to-r from-white via-purple-200 to-white light:from-gray-900 light:via-blue-600 light:to-gray-900 bg-clip-text text-transparent leading-[1.1] font-bold px-4">
            Transform Conversations
          </h1>
          <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold px-4 min-h-[1.2em]">
            <span className="text-gray-400 light:text-gray-500">in </span>
            <TypewriterText
              texts={domains}
              className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 light:from-blue-600 light:via-purple-600 light:to-blue-600 bg-clip-text text-transparent"
              typingSpeed={120}
              deletingSpeed={60}
              pauseDuration={2500}
            />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-400 light:text-gray-600 max-w-4xl mx-auto px-4 leading-relaxed"
        >
          AI voice agents that understand, respond, and take action—delivering human-like conversations at scale, 24/7.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-6 px-4"
        >
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#industry-selector"
            className="w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 light:from-indigo-700 light:via-blue-700 light:to-cyan-600 text-white font-semibold shadow-lg shadow-blue-900/20 hover:shadow-2xl hover:shadow-blue-800/30 transition-all duration-300 text-base md:text-lg text-center"
          >
            Try Live Demo
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 rounded-xl bg-white/5 light:bg-white/70 border border-white/30 light:border-indigo-200 text-white light:text-indigo-700 font-semibold hover:bg-white/10 light:hover:bg-white hover:border-white/50 light:hover:border-indigo-300 transition-all duration-300 text-base md:text-lg backdrop-blur-sm text-center"
          >
            Get Started Free
          </motion.a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-10 pt-8 md:pt-10 text-sm md:text-base text-gray-400 light:text-gray-600 px-4"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-purple-400 light:bg-blue-500 animate-pulse" />
            <span>No credit card required</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-purple-400 light:bg-blue-500 animate-pulse" />
            <span>Setup in 5 minutes</span>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-purple-400 light:bg-blue-500 animate-pulse" />
            <span>Free 14-day trial</span>
          </motion.div>
        </motion.div>

        {/* Animated Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-4xl mx-auto pt-12 md:pt-16"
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
              transition={{ duration: 0.5, delay: 1.3 + index * 0.1 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="text-center p-4 rounded-xl bg-white/5 light:bg-white/60 backdrop-blur-sm border border-white/10 light:border-gray-200"
            >
              <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 light:from-blue-600 light:to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-gray-400 light:text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}