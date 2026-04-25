import { motion } from 'motion/react';
import {
  MessageSquare,
  Brain,
  Zap,
  Clock,
  Users,
  BarChart3,
  Phone,
  CheckCircle,
  Settings,
  Globe,
  Shield,
  TrendingUp
} from 'lucide-react';

const features = [
  {
    icon: MessageSquare,
    title: 'Natural Conversations',
    description: 'Human-like voice interactions that understand context and intent',
  },
  {
    icon: Brain,
    title: 'AI-Powered Intelligence',
    description: 'Advanced NLP and machine learning for accurate responses',
  },
  {
    icon: Zap,
    title: 'Instant Responses',
    description: 'Lightning-fast processing with sub-second response times',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Round-the-clock service without breaks or downtime',
  },
  {
    icon: Users,
    title: 'Multi-Language Support',
    description: 'Communicate in 50+ languages with native accents',
  },
  {
    icon: BarChart3,
    title: 'Real-Time Analytics',
    description: 'Track performance, conversions, and insights instantly',
  },
  {
    icon: Phone,
    title: 'Omnichannel Integration',
    description: 'Seamlessly works across phone, web, and messaging apps',
  },
  {
    icon: CheckCircle,
    title: 'Task Automation',
    description: 'Automate bookings, CRM updates, and follow-ups',
  },
  {
    icon: Settings,
    title: 'Custom Workflows',
    description: 'Build tailored conversation flows for your business',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Scale to millions of conversations worldwide',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance (GDPR, HIPAA)',
  },
  {
    icon: TrendingUp,
    title: 'ROI Optimization',
    description: 'Maximize conversions with AI-driven insights',
  },
];

export function ComprehensiveFeatures() {
  return (
    <section className="relative py-24 md:py-32 px-4 md:px-6" id="features" style={{ contentVisibility: 'auto', containIntrinsicSize: '1200px' }}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 rounded-full bg-purple-500/10 light:bg-blue-500/10 border border-purple-500/20 light:border-blue-500/20 mb-6"
          >
            <span className="text-sm font-semibold text-purple-300 light:text-blue-600">
              Powerful Features
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-white light:from-gray-900 light:via-blue-600 light:to-gray-900 bg-clip-text text-transparent">
            Everything You Need to Scale
          </h2>
          <p className="text-lg md:text-xl text-gray-400 light:text-gray-600 max-w-3xl mx-auto">
            Built for enterprise performance with features that drive real business results
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="group relative"
            >
              {/* Glass Card */}
              <div className="relative h-full p-6 md:p-8 rounded-2xl bg-white/5 light:bg-white/80 backdrop-blur-sm border border-white/10 light:border-gray-200 hover:bg-white/10 light:hover:bg-white hover:border-purple-500/30 light:hover:border-blue-300 transition-all duration-300 overflow-hidden">
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/5 group-hover:to-blue-500/5 light:group-hover:from-blue-500/5 light:group-hover:to-purple-500/5 transition-all duration-300" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 light:from-blue-500/20 light:to-purple-500/20 border border-purple-500/30 light:border-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="w-6 h-6 text-purple-300 light:text-blue-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-semibold mb-3 text-white light:text-gray-900 group-hover:text-purple-300 light:group-hover:text-blue-600 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 light:text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {[
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '<200ms', label: 'Response Time' },
            { value: '50+', label: 'Languages' },
            { value: '10M+', label: 'Calls/Month' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 light:from-blue-600 light:to-purple-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-400 light:text-gray-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}