import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Brain, Cog, MessagesSquare, Workflow } from 'lucide-react';

export function Differentiation() {
  const pillars = [
    {
      icon: Brain,
      title: 'Context-Aware Conversations',
      description: 'Our AI doesn\'t just respond—it understands. With advanced memory and contextual awareness, every conversation picks up where the last one left off, creating truly personalized experiences.',
      features: ['Multi-turn conversation memory', 'Customer history integration', 'Sentiment analysis']
    },
    {
      icon: Cog,
      title: 'Action-Driven AI',
      description: 'Beyond talk, our agents take action. Book appointments, update CRMs, process payments, and trigger workflows—all within the same conversation without human intervention.',
      features: ['Real-time CRM updates', 'Payment processing', 'Calendar management']
    },
    {
      icon: MessagesSquare,
      title: 'Unified Chat + Voice',
      description: 'Seamlessly switch between voice and text channels. Start a conversation on the phone and continue via SMS or WhatsApp without losing context or momentum.',
      features: ['Omnichannel continuity', 'Channel-agnostic memory', 'Unified inbox']
    },
    {
      icon: Workflow,
      title: 'Business-Ready Workflows',
      description: 'Pre-built workflows for common use cases get you started in minutes. Customize and extend with our visual workflow builder—no coding required.',
      features: ['Visual workflow builder', 'Template library', 'Custom logic support']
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
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-purple-400 light:from-[#0F172A] light:via-[#1E293B] light:to-purple-600 bg-clip-text text-transparent">
            What Makes Us Different
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            Built for results, not just conversations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 50, scale: 0.9, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
                viewport={{ once: true, margin: "-50px", amount: 0.3 }}
                transition={{ duration: 0.7, delay: idx * 0.15, type: "spring", stiffness: 80, damping: 12 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <GlassCard className="p-8 h-full">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-cyan-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(59,130,246,0.3)] light:shadow-[0_8px_30px_rgba(59,130,246,0.2)] group-hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] light:group-hover:shadow-[0_12px_40px_rgba(59,130,246,0.3)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Icon className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-2xl text-white light:text-[#0F172A] mb-4">{pillar.title}</h3>
                  <p className="text-[#A1A1AA] light:text-[#64748B] leading-relaxed mb-6">{pillar.description}</p>
                  <ul className="space-y-2">
                    {pillar.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-sm text-blue-400 light:text-blue-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 light:bg-blue-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
