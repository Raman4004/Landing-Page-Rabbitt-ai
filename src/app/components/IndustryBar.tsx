import { motion } from 'motion/react';
import { ShoppingCart, GraduationCap, Building2, Users } from 'lucide-react';

export function IndustryBar() {
  const industries = [
    { name: 'E-commerce', icon: ShoppingCart },
    { name: 'EdTech', icon: GraduationCap },
    { name: 'BFSI', icon: Building2 },
    { name: 'Recruitment', icon: Users }
  ];

  return (
    <div className="py-20 px-6 border-y border-white/10 light:border-blue-100">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center text-[#A1A1AA] light:text-[#64748B] mb-12"
        >
          Trusted across industries
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 30, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px", amount: 0.6 }}
                transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 120, damping: 12 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="flex flex-col items-center gap-3 p-6 rounded-xl bg-white/[0.02] light:bg-blue-50/50 border border-white/5 light:border-blue-100 hover:bg-white/[0.04] light:hover:bg-blue-100/70 transition-all duration-300"
              >
                <Icon className="w-8 h-8 text-blue-500 light:text-blue-600" />
                <span className="text-white light:text-[#0F172A]">{industry.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
