import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Heart, ShoppingBag, GraduationCap, ArrowRight } from 'lucide-react';

export type IndustryType = 'healthcare' | 'ecommerce' | 'education';

interface DemoSelectorProps {
  onSelectIndustry: (industry: IndustryType) => void;
  onBack: () => void;
}

export function DemoSelector({ onSelectIndustry, onBack }: DemoSelectorProps) {
  const industries = [
    {
      id: 'healthcare' as IndustryType,
      icon: Heart,
      title: 'Healthcare',
      description: 'Appointment scheduling, patient follow-ups, and prescription reminders',
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-500/20 to-rose-500/20',
      lightBgGradient: 'from-pink-50 to-rose-50',
      context: 'Medical clinic managing patient appointments and health checkups',
    },
    {
      id: 'ecommerce' as IndustryType,
      icon: ShoppingBag,
      title: 'E-commerce',
      description: 'Cart recovery, order tracking, and product recommendations',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/20 to-cyan-500/20',
      lightBgGradient: 'from-blue-50 to-cyan-50',
      context: 'Online store recovering abandoned carts and assisting customers',
    },
    {
      id: 'education' as IndustryType,
      icon: GraduationCap,
      title: 'Education',
      description: 'Enrollment assistance, course inquiries, and student support',
      gradient: 'from-purple-500 to-indigo-500',
      bgGradient: 'from-purple-500/20 to-indigo-500/20',
      lightBgGradient: 'from-purple-50 to-indigo-50',
      context: 'Educational institution handling student inquiries and enrollments',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={onBack}
          className="mb-12 flex items-center gap-2 text-gray-400 light:text-gray-600 hover:text-white light:hover:text-gray-900 transition-colors group"
        >
          <ArrowRight className="w-5 h-5 rotate-180 group-hover:-translate-x-1 transition-transform" />
          <span>Back to home</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 light:from-[#8B5E3C] light:via-[#D97706] light:to-[#F59E0B] bg-clip-text text-transparent leading-tight">
            Choose Your Industry
          </h2>
          <p className="text-xl text-gray-300 light:text-gray-700 max-w-2xl mx-auto">
            Experience our AI voice agent in action with industry-specific scenarios
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.4 + idx * 0.15,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group cursor-pointer"
                onClick={() => onSelectIndustry(industry.id)}
              >
                <GlassCard className="p-8 h-full hover:shadow-[0_20px_60px_-15px_rgba(139,92,246,0.6)] light:hover:shadow-[0_20px_60px_-15px_rgba(249,115,22,0.4)] relative overflow-hidden">
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${industry.bgGradient} light:${industry.lightBgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      <Icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl mb-4 text-white light:text-[#0F172A] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:${industry.gradient} transition-all duration-300">
                      {industry.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-400 light:text-gray-600 leading-relaxed mb-6">
                      {industry.description}
                    </p>

                    {/* Context badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 light:bg-gray-100 border border-white/10 light:border-gray-200">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-sm text-gray-300 light:text-gray-700">Ready to demo</span>
                    </div>

                    {/* Arrow indicator */}
                    <div className="mt-6 flex items-center gap-2 text-sm text-purple-400 light:text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span>Start demo</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Info text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-center mt-12 text-gray-400 light:text-gray-600"
        >
          Each demo includes pre-configured scenarios and realistic conversations
        </motion.p>
      </div>
    </section>
  );
}
