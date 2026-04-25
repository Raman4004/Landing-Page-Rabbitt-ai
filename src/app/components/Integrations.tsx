import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { Database, MessageSquare, Phone as PhoneIcon, Code2, Blocks, Zap } from 'lucide-react';

export function Integrations() {
  const integrations = [
    { name: 'Salesforce', category: 'CRM', icon: Database, color: 'blue' },
    { name: 'HubSpot', category: 'CRM', icon: Database, color: 'orange' },
    { name: 'WhatsApp', category: 'Messaging', icon: MessageSquare, color: 'green' },
    { name: 'Twilio', category: 'Telephony', icon: PhoneIcon, color: 'red' },
    { name: 'REST API', category: 'API', icon: Code2, color: 'purple' },
    { name: 'Zapier', category: 'Automation', icon: Zap, color: 'yellow' },
    { name: 'Zendesk', category: 'Support', icon: Blocks, color: 'teal' },
    { name: 'Slack', category: 'Messaging', icon: MessageSquare, color: 'pink' }
  ];

  return (
    <div className="py-32 px-6 bg-gradient-to-b from-transparent via-blue-950/10 light:via-purple-100/30 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-blue-400 light:from-[#0F172A] light:via-[#1E293B] light:to-blue-600 bg-clip-text text-transparent">
            Seamless Integrations
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            Connect with your existing tools and workflows in minutes
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {integrations.map((integration, idx) => {
            const Icon = integration.icon;
            return (
              <motion.div
                key={integration.name}
                initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-30px", amount: 0.5 }}
                transition={{ duration: 0.6, delay: idx * 0.08, type: "spring", stiffness: 150, damping: 10 }}
                whileHover={{ scale: 1.1, rotate: 3 }}
                className="group"
              >
                <GlassCard className="p-6 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 light:from-blue-100 light:to-purple-100 border border-blue-500/30 light:border-blue-300 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Icon className="w-8 h-8 text-blue-400 light:text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h4 className="text-white light:text-[#0F172A] mb-1">{integration.name}</h4>
                  <p className="text-sm text-[#A1A1AA] light:text-[#64748B]">{integration.category}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-[#A1A1AA] light:text-[#64748B]">
            And 50+ more integrations available
          </p>
        </motion.div>
      </div>
    </div>
  );
}
