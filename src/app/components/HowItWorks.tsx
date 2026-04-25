import { motion } from 'motion/react';
import { Phone, Brain, MessageSquare, Cog, UserPlus } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    { icon: Phone, title: 'Call', description: 'Customer initiates or receives call' },
    { icon: Brain, title: 'Understand', description: 'AI processes intent and context' },
    { icon: MessageSquare, title: 'Respond', description: 'Natural conversation begins' },
    { icon: Cog, title: 'Act', description: 'Execute tasks and workflows' },
    { icon: UserPlus, title: 'Transfer', description: 'Handoff to human if needed' }
  ];

  return (
    <div className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-blue-400 light:from-[#0F172A] light:via-[#1E293B] light:to-blue-600 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            Five steps from connection to resolution
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600/20 via-purple-600/40 to-blue-600/20 light:from-blue-300/40 light:via-purple-300/60 light:to-blue-300/40 -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40, scale: 0.7, rotateX: 30 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  viewport={{ once: true, margin: "-50px", amount: 0.5 }}
                  transition={{ duration: 0.7, delay: idx * 0.15, type: "spring", stiffness: 100, damping: 12 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.4)] light:shadow-[0_8px_40px_rgba(59,130,246,0.25)] hover:scale-110 hover:rotate-6 transition-all duration-300 animate-glow-pulse">
                      <Icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    {idx < steps.length - 1 && (
                      <motion.div
                        className="absolute -right-12 top-1/2 w-8 h-0.5 bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 -translate-y-1/2 hidden lg:block"
                        initial={{ scaleX: 0, opacity: 0 }}
                        whileInView={{ scaleX: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.15 + 0.3 }}
                        style={{ transformOrigin: 'left' }}
                      />
                    )}
                  </div>
                  <h3 className="text-xl text-white light:text-[#0F172A] mb-2">{step.title}</h3>
                  <p className="text-sm text-[#A1A1AA] light:text-[#64748B]">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
