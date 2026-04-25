import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Mic2, Globe, Zap, GitBranch, UserCog, Boxes, BarChart3, Megaphone } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Mic2,
      title: 'Human-like Voice',
      description: 'Natural speech patterns with emotion and personality that customers can\'t distinguish from humans.'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Converse in 30+ languages with native accents and cultural understanding.'
    },
    {
      icon: Zap,
      title: 'Real-time Response',
      description: 'Sub-second response times that feel like natural conversation flow.'
    },
    {
      icon: GitBranch,
      title: 'Smart Routing',
      description: 'Intelligent call routing based on intent, sentiment, and customer history.'
    },
    {
      icon: UserCog,
      title: 'Human Handoff',
      description: 'Seamless transfer to human agents with full context when needed.'
    },
    {
      icon: Boxes,
      title: 'CRM Integrations',
      description: 'Native integrations with Salesforce, HubSpot, and 50+ CRM platforms.'
    },
    {
      icon: BarChart3,
      title: 'Call Recording & Analytics',
      description: 'Comprehensive insights on call performance, sentiment, and conversion metrics.'
    },
    {
      icon: Megaphone,
      title: 'Outbound Campaigns',
      description: 'Launch targeted campaigns at scale with personalized messaging and follow-ups.'
    }
  ];

  return (
    <div className="py-32 px-6 bg-gradient-to-b from-transparent via-blue-950/10 light:via-blue-100/30 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-purple-400 light:from-[#0F172A] light:via-[#1E293B] light:to-purple-600 bg-clip-text text-transparent">
            Enterprise-Grade Features
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            Built for scale, designed for performance, optimized for conversions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.85, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px", amount: 0.4 }}
                transition={{ duration: 0.6, delay: idx * 0.08, type: "spring", stiffness: 120, damping: 12 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <GlassCard className="p-6 h-full">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/20 to-purple-600/20 light:from-blue-100 light:to-purple-100 border border-blue-500/30 light:border-blue-300 flex items-center justify-center mb-4 group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 text-blue-400 light:text-blue-600 group-hover:animate-pulse" />
                  </div>
                  <h3 className="text-lg text-white light:text-[#0F172A] mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#A1A1AA] light:text-[#64748B] leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
