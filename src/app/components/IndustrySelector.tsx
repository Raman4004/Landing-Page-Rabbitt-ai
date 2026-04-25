import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Heart, ShoppingBag, GraduationCap } from 'lucide-react';

export type IndustryType = 'healthcare' | 'ecommerce' | 'education';

interface IndustrySelectorProps {
  onSelectIndustry: (industry: IndustryType) => void;
}

export function IndustrySelector({ onSelectIndustry }: IndustrySelectorProps) {
  const industries = [
    {
      id: 'healthcare' as IndustryType,
      icon: Heart,
      title: 'Healthcare',
      description: 'Appointment scheduling, patient follow-ups, and prescription reminders',
      gradient: 'from-pink-500 to-rose-500',
      iconBg: 'bg-pink-500',
    },
    {
      id: 'ecommerce' as IndustryType,
      icon: ShoppingBag,
      title: 'E-commerce',
      description: 'Cart recovery, order tracking, and product recommendations',
      gradient: 'from-blue-500 to-cyan-500',
      iconBg: 'bg-blue-500',
    },
    {
      id: 'education' as IndustryType,
      icon: GraduationCap,
      title: 'Education',
      description: 'Enrollment assistance, course inquiries, and student support',
      gradient: 'from-purple-500 to-indigo-500',
      iconBg: 'bg-purple-500',
    },
  ];

  return (
    <section id="industry-selector" className="relative px-4 md:px-6 pt-14 md:pt-18 pb-6 md:pb-8" style={{ contentVisibility: 'auto', containIntrinsicSize: '1100px' }}>
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6 bg-gradient-to-r from-white to-purple-200 light:from-gray-900 light:via-blue-600 light:to-gray-900 bg-clip-text text-transparent font-bold px-4">
            Choose Your Industry
          </h2>
          <p className="text-base md:text-lg text-gray-300 light:text-gray-600 max-w-2xl mx-auto px-4">
            Experience our AI voice agent in action with industry-specific scenarios
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="cursor-pointer"
                onClick={() => onSelectIndustry(industry.id)}
              >
                <GlassCard className="p-6 md:p-8 h-full text-center hover:shadow-[0_20px_60px_-15px_rgba(168,85,247,0.5)] light:hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.3)]">
                  {/* Icon */}
                  <div className="flex justify-center mb-5 md:mb-6">
                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl ${industry.iconBg} light:bg-gradient-to-br light:${industry.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl mb-3 md:mb-4 text-white light:text-gray-900 font-semibold">
                    {industry.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm md:text-base text-gray-400 light:text-gray-600 leading-relaxed mb-5 md:mb-6">
                    {industry.description}
                  </p>

                  {/* Ready badge */}
                  <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/5 light:bg-green-50 border border-white/10 light:border-green-200">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs md:text-sm text-gray-300 light:text-green-700">Ready to demo</span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Info text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-8 md:mt-10 text-gray-400 light:text-gray-600"
        >
          Each demo includes pre-configured scenarios and realistic conversations
        </motion.p>
      </div>
    </section>
  );
}
