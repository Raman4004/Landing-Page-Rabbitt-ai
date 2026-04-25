import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { AnimatedCounter } from './AnimatedCounter';
import { TrendingUp, Phone, CheckCircle2, DollarSign, ArrowUpRight, Activity } from 'lucide-react';

export function DashboardPreview() {
  const stats = [
    {
      label: 'Total Calls',
      value: '12,847',
      change: '+23%',
      changeLabel: 'vs last month',
      icon: Phone,
      gradient: 'from-blue-500 to-cyan-500',
      chartColor: '#3B82F6'
    },
    {
      label: 'Completion Rate',
      value: '94.2%',
      change: '+5.2%',
      changeLabel: 'vs last month',
      icon: CheckCircle2,
      gradient: 'from-green-500 to-emerald-500',
      chartColor: '#10B981'
    },
    {
      label: 'Conversion Rate',
      value: '67.8%',
      change: '+12.4%',
      changeLabel: 'vs last month',
      icon: TrendingUp,
      gradient: 'from-purple-500 to-pink-500',
      chartColor: '#8B5CF6'
    },
    {
      label: 'Revenue Impact',
      value: '$284K',
      change: '+31.2%',
      changeLabel: 'vs last month',
      icon: DollarSign,
      gradient: 'from-orange-500 to-yellow-500',
      chartColor: '#F59E0B'
    }
  ];

  const recentCalls = [
    { customer: 'Sarah Martinez', type: 'Cart Recovery', status: 'Completed', duration: '3:24', outcome: 'Converted', time: '2m ago' },
    { customer: 'James Chen', type: 'Lead Qualification', status: 'In Progress', duration: '1:45', outcome: 'Qualified', time: '5m ago' },
    { customer: 'Emma Thompson', type: 'Appointment', status: 'Completed', duration: '2:15', outcome: 'Booked', time: '12m ago' },
    { customer: 'Michael Ross', type: 'Support', status: 'Transferred', duration: '4:32', outcome: 'Resolved', time: '18m ago' },
    { customer: 'Lisa Anderson', type: 'Cart Recovery', status: 'Completed', duration: '2:48', outcome: 'Converted', time: '25m ago' }
  ];

  // Mini chart data simulation
  const generateMiniChart = (points: number) => {
    return Array.from({ length: points }, () => 30 + Math.random() * 50);
  };

  return (
    <div className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 light:bg-blue-100 border border-blue-500/20 light:border-blue-200 mb-6">
            <Activity className="w-4 h-4 text-blue-400 light:text-blue-600 animate-pulse" />
            <span className="text-blue-400 light:text-blue-600 text-sm">Live Analytics</span>
          </div>
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-blue-400 light:from-[#0F172A] light:via-[#1E293B] light:to-blue-600 bg-clip-text text-transparent">
            Real-Time Analytics Dashboard
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            Track performance, monitor calls, and measure impact with comprehensive insights
          </p>
        </motion.div>

        {/* Stats grid with mini charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            const chartData = generateMiniChart(12);
            const maxValue = Math.max(...chartData);

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40, scale: 0.9, rotateX: 45 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px", amount: 0.4 }}
                transition={{ duration: 0.6, delay: idx * 0.12, type: "spring", stiffness: 120, damping: 15 }}
                whileHover={{ y: -8, scale: 1.03 }}
              >
                <GlassCard className="p-6 h-full hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.5)] light:hover:shadow-[0_20px_60px_-15px_rgba(59,130,246,0.3)]">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-1 text-green-400 light:text-green-600">
                      <ArrowUpRight className="w-4 h-4" />
                      <span className="text-sm font-medium">{stat.change}</span>
                    </div>
                  </div>

                  <AnimatedCounter value={stat.value} className="text-3xl font-bold text-white light:text-[#0F172A] mb-1" />
                  <div className="text-sm text-[#A1A1AA] light:text-[#64748B] mb-4">{stat.label}</div>

                  {/* Mini chart */}
                  <div className="flex items-end gap-1 h-12">
                    {chartData.map((value, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${(value / maxValue) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 + i * 0.05 }}
                        className={`flex-1 rounded-sm bg-gradient-to-t ${stat.gradient} opacity-60`}
                      />
                    ))}
                  </div>

                  <div className="text-xs text-[#A1A1AA]/60 light:text-[#64748B]/60 mt-2">
                    {stat.changeLabel}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Call logs table - enhanced */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <GlassCard hover={false} className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-white light:text-[#0F172A] mb-1">Recent Calls</h3>
                <p className="text-sm text-[#A1A1AA] light:text-[#64748B]">Latest customer interactions</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-[#A1A1AA] light:text-[#64748B]">Live</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 light:border-blue-100">
                    <th className="text-left py-4 text-xs uppercase tracking-wider text-[#A1A1AA] light:text-[#64748B] font-medium">Customer</th>
                    <th className="text-left py-4 text-xs uppercase tracking-wider text-[#A1A1AA] light:text-[#64748B] font-medium">Type</th>
                    <th className="text-left py-4 text-xs uppercase tracking-wider text-[#A1A1AA] light:text-[#64748B] font-medium">Status</th>
                    <th className="text-left py-4 text-xs uppercase tracking-wider text-[#A1A1AA] light:text-[#64748B] font-medium">Duration</th>
                    <th className="text-left py-4 text-xs uppercase tracking-wider text-[#A1A1AA] light:text-[#64748B] font-medium">Outcome</th>
                    <th className="text-left py-4 text-xs uppercase tracking-wider text-[#A1A1AA] light:text-[#64748B] font-medium">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentCalls.map((call, idx) => (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0, x: -30, scale: 0.95 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: true, margin: "-20px" }}
                      transition={{ duration: 0.5, delay: idx * 0.08, type: "spring", stiffness: 100 }}
                      whileHover={{ scale: 1.01, x: 5 }}
                      className="border-b border-white/5 light:border-blue-50 hover:bg-white/[0.03] light:hover:bg-blue-50/50 transition-all duration-200 group"
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-medium">
                            {call.customer.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium text-white light:text-[#0F172A]">{call.customer}</span>
                        </div>
                      </td>
                      <td className="py-4 text-[#A1A1AA] light:text-[#64748B]">{call.type}</td>
                      <td className="py-4">
                        <span
                          className={`
                            inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
                            ${call.status === 'Completed' ? 'bg-green-500/20 light:bg-green-100 border border-green-500/30 light:border-green-300 text-green-400 light:text-green-700' : ''}
                            ${call.status === 'In Progress' ? 'bg-blue-500/20 light:bg-blue-100 border border-blue-500/30 light:border-blue-300 text-blue-400 light:text-blue-700' : ''}
                            ${call.status === 'Transferred' ? 'bg-purple-500/20 light:bg-purple-100 border border-purple-500/30 light:border-purple-300 text-purple-400 light:text-purple-700' : ''}
                          `}
                        >
                          {call.status === 'In Progress' && <div className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
                          {call.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <span className="font-mono text-sm text-[#A1A1AA] light:text-[#64748B]">{call.duration}</span>
                      </td>
                      <td className="py-4">
                        <span className="font-medium text-white light:text-[#0F172A]">{call.outcome}</span>
                      </td>
                      <td className="py-4 text-[#A1A1AA] light:text-[#64748B] text-sm">{call.time}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 light:border-blue-100 flex items-center justify-between">
              <p className="text-sm text-[#A1A1AA] light:text-[#64748B]">
                Showing 5 of 127 recent calls
              </p>
              <button className="px-4 py-2 text-sm text-blue-400 light:text-blue-600 hover:text-blue-300 light:hover:text-blue-700 transition-colors">
                View all calls →
              </button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
