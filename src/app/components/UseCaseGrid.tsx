import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Headphones, ShoppingBag, Target, Calendar, UserCheck, CreditCard } from 'lucide-react';

export function UseCaseGrid() {
  const useCases = [
    {
      icon: Headphones,
      title: 'Customer Support Calls',
      description: 'Handle customer inquiries 24/7 with intelligent AI agents that understand context and resolve issues instantly.'
    },
    {
      icon: ShoppingBag,
      title: 'Cart Recovery Calls',
      description: 'Recover abandoned carts with personalized outbound calls that address customer concerns and drive conversions.'
    },
    {
      icon: Target,
      title: 'Lead Qualification',
      description: 'Automatically qualify leads through natural conversations, scoring prospects and routing hot leads to your sales team.'
    },
    {
      icon: Calendar,
      title: 'Appointment Booking',
      description: 'Schedule appointments seamlessly with calendar integration, automated reminders, and smart rescheduling.'
    },
    {
      icon: UserCheck,
      title: 'Interview Screening',
      description: 'Conduct initial candidate screenings at scale, evaluating responses and identifying top talent efficiently.'
    },
    {
      icon: CreditCard,
      title: 'Payment Reminders',
      description: 'Send friendly payment reminders and process collections with empathy while maintaining compliance.'
    }
  ];

  return (
    <div className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-blue-400 light:from-[#0F172A] light:via-[#1E293B] light:to-blue-600 bg-clip-text text-transparent">
            Automate Every Conversation
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            From customer support to sales, handle thousands of calls simultaneously with AI agents that sound human and deliver results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, idx) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px", amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.12,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <GlassCard className="p-8 h-full relative overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent animate-shimmer" />
                  </div>
                  <div className="relative z-10">
                  <motion.div
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 light:from-blue-100 light:to-purple-100 border border-blue-500/30 light:border-blue-300 flex items-center justify-center mb-6"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon className="w-7 h-7 text-blue-400 light:text-blue-600" />
                  </motion.div>
                  <h3 className="text-xl text-white light:text-[#0F172A] mb-3">{useCase.title}</h3>
                  <p className="text-[#A1A1AA] light:text-[#64748B] leading-relaxed">{useCase.description}</p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
