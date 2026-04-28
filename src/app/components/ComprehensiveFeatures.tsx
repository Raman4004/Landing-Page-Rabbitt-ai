import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Brain, Workflow, Bot } from 'lucide-react';

interface FeatureCard {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  icon: ReactNode;
  glowColor: string;
}

const features: FeatureCard[] = [
  {
    id: 1,
    title: 'Smart Automation',
    description: 'Automate complex workflows with AI-powered intelligence that learns and adapts to your needs.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-abstract-digital-waves-7525/1080p.mp4',
    icon: <Zap className="w-6 h-6" aria-hidden="true" />,
    glowColor: 'rgba(59, 130, 246, 0.5)',
  },
  {
    id: 2,
    title: 'Neural Processing',
    description: 'Advanced neural networks process data in real-time, delivering insights at unprecedented speed.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-blue-particles-flowing-7537/1080p.mp4',
    icon: <Brain className="w-6 h-6" aria-hidden="true" />,
    glowColor: 'rgba(168, 85, 247, 0.5)',
  },
  {
    id: 3,
    title: 'Workflow Orchestration',
    description: 'Seamlessly coordinate multiple AI agents to handle complex tasks across your organization.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-network-of-lines-and-dots-9837/1080p.mp4',
    icon: <Workflow className="w-6 h-6" aria-hidden="true" />,
    glowColor: 'rgba(236, 72, 153, 0.5)',
  },
  {
    id: 4,
    title: 'Intelligent Insights',
    description: 'Transform raw data into actionable intelligence with our cutting-edge AI analytics engine.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-glowing-particles-7534/1080p.mp4',
    icon: <Sparkles className="w-6 h-6" aria-hidden="true" />,
    glowColor: 'rgba(34, 197, 94, 0.5)',
  },
  {
    id: 5,
    title: 'AI Assistants',
    description: 'Deploy specialized AI assistants that understand context and deliver personalized experiences.',
    videoUrl: 'https://cdn.coverr.co/videos/coverr-abstract-technology-background-7528/1080p.mp4',
    icon: <Bot className="w-6 h-6" aria-hidden="true" />,
    glowColor: 'rgba(249, 115, 22, 0.5)',
  },
];

const stats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '<200ms', label: 'Response Time' },
  { value: '50+', label: 'Languages' },
  { value: '10M+', label: 'Calls/Month' },
];

export function ComprehensiveFeatures() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section
      id="features"
      className="relative py-20 md:py-28 px-4 md:px-6 scroll-mt-28"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '1500px' }}
      aria-labelledby="features-heading"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-16"
        >
          <h2 id="features-heading" className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            AI-Powered Features
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto">
            Experience the future of automation with our intelligent platform designed to transform your workflow
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onHoverStart={() => setHoveredCard(feature.id)}
              onHoverEnd={() => setHoveredCard(null)}
              className="relative group"
            >
              <div
                className="relative h-[400px] rounded-3xl overflow-hidden border border-white/20 dark:border-white/15 backdrop-blur-sm"
                style={{
                  boxShadow:
                    hoveredCard === feature.id
                      ? `0 0 40px ${feature.glowColor}, 0 0 80px ${feature.glowColor}`
                      : '0 10px 40px rgba(15, 23, 42, 0.25)',
                }}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <motion.video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredCard === feature.id ? 1.1 : 1,
                    }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  >
                    <source src={feature.videoUrl} type="video/mp4" />
                  </motion.video>
                </div>

                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"
                  animate={{
                    opacity: hoveredCard === feature.id ? 0.6 : 0.8,
                  }}
                  transition={{ duration: 0.3 }}
                />

                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/12 via-transparent to-transparent" />

                <div className="relative h-full flex flex-col justify-between p-8">
                  <motion.div
                    animate={{
                      y: hoveredCard === feature.id ? -10 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 mb-6"
                      animate={{
                        scale: hoveredCard === feature.id ? 1.1 : 1,
                        rotate: hoveredCard === feature.id ? 5 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-white">{feature.icon}</div>
                    </motion.div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-white/80 text-base sm:text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>

                  <motion.div
                    className="flex items-center gap-2 text-white/60"
                    animate={{
                      opacity: hoveredCard === feature.id ? 1 : 0,
                      x: hoveredCard === feature.id ? 0 : -10,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-sm font-medium">Explore feature</span>
                    <motion.div
                      animate={{
                        x: hoveredCard === feature.id ? [0, 5, 0] : 0,
                      }}
                      transition={{
                        duration: 1,
                        repeat: hoveredCard === feature.id ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                    >
                      →
                    </motion.div>
                  </motion.div>
                </div>

                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${feature.glowColor} 0%, transparent 70%)`,
                  }}
                  animate={{
                    opacity: hoveredCard === feature.id ? 0.3 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-14 md:mt-20"
        >
          <div className="rounded-3xl border border-blue-300/25 dark:border-blue-500/20 bg-[linear-gradient(160deg,rgba(3,7,18,0.96)_0%,rgba(7,17,38,0.95)_45%,rgba(3,12,38,0.97)_100%)] p-5 md:p-8 shadow-[0_20px_80px_rgba(2,6,23,0.45)]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.1 }}
                  className="rounded-2xl border border-blue-400/20 bg-black/35 px-4 py-5 md:px-5 md:py-6 text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#2f87ff] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-blue-100/75">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
