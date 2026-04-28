import { motion } from 'motion/react';
import { Heart, ShoppingBag, GraduationCap, Play } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export type IndustryType = 'healthcare' | 'ecommerce' | 'education';

interface IndustrySelectorProps {
  onSelectIndustry: (industry: IndustryType) => void;
}

export function IndustrySelector({ onSelectIndustry }: IndustrySelectorProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const industries = [
    {
      id: 'healthcare' as IndustryType,
      icon: Heart,
      title: 'Healthcare',
      description: 'Appointment scheduling, patient follow-ups, and prescription reminders',
      iconGradient: 'linear-gradient(135deg, #0062ff 0%, #3b82f6 100%)',
    },
    {
      id: 'ecommerce' as IndustryType,
      icon: ShoppingBag,
      title: 'E-commerce',
      description: 'Cart recovery, order tracking, and product recommendations',
      iconGradient: 'linear-gradient(135deg, #0b63f6 0%, #06b6d4 100%)',
    },
    {
      id: 'education' as IndustryType,
      icon: GraduationCap,
      title: 'Education',
      description: 'Enrollment assistance, course inquiries, and student support',
      iconGradient: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)',
    },
  ];

  return (
    <section id="industry-selector" className="relative px-4 md:px-6 pt-14 md:pt-18 pb-6 md:pb-8 scroll-mt-28" style={{ contentVisibility: 'auto', containIntrinsicSize: '1100px' }} aria-labelledby="industry-heading">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 id="industry-heading" className="text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6 bg-gradient-to-r from-[#0f172a] via-[#0062ff] to-[#0ea5e9] dark:from-white dark:via-blue-300 dark:to-cyan-200 bg-clip-text text-transparent font-bold px-4 text-balance">
            Choose Your Industry
          </h2>
          <p className="text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
            Experience our AI voice agent in action with industry-specific scenarios
          </p>
        </motion.div>

        {/* Industry Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.button
                key={industry.id}
                type="button"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 60, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.8,
                  delay: idx * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.01 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                className="group cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-2xl"
                onClick={() => onSelectIndustry(industry.id)}
                aria-label={`Start ${industry.title} live demo`}
              >
                <div className="relative overflow-hidden rounded-[1.7rem] border border-blue-200/90 dark:border-white/10 bg-[linear-gradient(160deg,#ffffff_0%,#f5f9ff_58%,#edf4ff_100%)] dark:bg-none dark:bg-white/5 dark:backdrop-blur-sm p-6 md:p-8 h-full text-center shadow-[0_16px_45px_-20px_rgba(15,23,42,0.28)] dark:shadow-[0_16px_40px_-20px_rgba(2,6,23,0.5)] group-hover:shadow-[0_24px_55px_-20px_rgba(0,98,255,0.28)] transition-shadow">
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_12%,rgba(59,130,246,0.09),transparent_44%),radial-gradient(circle_at_84%_86%,rgba(14,165,233,0.07),transparent_42%)] dark:bg-[radial-gradient(circle_at_20%_12%,rgba(59,130,246,0.1),transparent_45%),radial-gradient(circle_at_84%_86%,rgba(14,165,233,0.08),transparent_43%)]" />
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="flex justify-center mb-5 md:mb-6">
                      <div
                        className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-[1.03] transition-transform duration-300"
                        style={{ background: industry.iconGradient }}
                      >
                        <Icon className="w-8 h-8 md:w-10 md:h-10 text-white" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl mb-3 md:mb-4 text-[#050e21] dark:text-white font-semibold">
                      {industry.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5 md:mb-6">
                      {industry.description}
                    </p>

                    {/* Demo cue */}
                    <div className="flex flex-col items-center gap-2.5">
                      <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-200 dark:bg-white/10 dark:border-blue-300/40 flex items-center justify-center shadow-sm">
                        <Play className="w-4 h-4 text-[#0062ff] fill-[#0062ff] dark:text-blue-300 dark:fill-blue-300" aria-hidden="true" />
                      </div>
                      <span className="inline-flex w-12 items-center justify-center py-1 rounded-md bg-black text-white dark:text-blue-300 text-xs font-semibold tracking-wide uppercase">
                        Play
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Info text */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.6 }}
          className="text-center mt-8 md:mt-10 text-slate-600 dark:text-gray-400"
        >
          Each demo includes pre-configured scenarios and realistic conversations
        </motion.p>
      </div>
    </section>
  );
}
