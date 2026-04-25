import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { VoiceWaveform } from './VoiceWaveform';
import { Volume2, Mic, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { IndustryType } from './IndustrySelector';

interface LiveDemoSectionProps {
  industry: IndustryType;
  onClose: () => void;
}

interface Message {
  role: 'ai' | 'user';
  text: string;
}

const industryData = {
  healthcare: {
    title: 'Healthcare Demo',
    subtitle: 'Patient Appointment Scheduling',
    conversation: [
      { role: 'ai' as const, text: 'Hello! This is Sarah from Wellness Medical Clinic. Am I speaking with John Davis?' },
      { role: 'user' as const, text: 'Yes, this is John.' },
      { role: 'ai' as const, text: 'Great! I\'m calling to confirm your annual checkup appointment scheduled for next Tuesday at 10 AM with Dr. Martinez. Will you be able to make it?' },
      { role: 'user' as const, text: 'Actually, I need to reschedule. Can we do it on Wednesday afternoon instead?' },
      { role: 'ai' as const, text: 'Of course! Let me check our availability. I have Wednesday at 2 PM or 4 PM with Dr. Martinez. Which works better for you?' },
    ],
  },
  ecommerce: {
    title: 'E-commerce Demo',
    subtitle: 'Cart Recovery Assistance',
    conversation: [
      { role: 'ai' as const, text: 'Hi! This is Alex from StyleHub. I noticed you left some items in your cart earlier today. I wanted to see if I could help you complete your purchase!' },
      { role: 'user' as const, text: 'Oh yes, I was looking at those running shoes but wasn\'t sure about the size.' },
      { role: 'ai' as const, text: 'I completely understand! Based on your previous orders, you typically wear size 10. The Nike Air Zoom you were looking at runs true to size. Would you like me to add size 10 to your order?' },
      { role: 'user' as const, text: 'That sounds good. How much would the total be?' },
      { role: 'ai' as const, text: 'Great choice! The total would be $129.99, and since you\'re a VIP member, you get free express shipping. Plus, I can apply a 10% discount code - bringing it down to $116.99. Would you like to proceed?' },
    ],
  },
  education: {
    title: 'Education Demo',
    subtitle: 'Course Enrollment Support',
    conversation: [
      { role: 'ai' as const, text: 'Good afternoon! This is Emily from Tech Academy. I\'m calling regarding your interest in our Data Science bootcamp. Do you have a few minutes to chat?' },
      { role: 'user' as const, text: 'Yes, I do. I was browsing the course details yesterday.' },
      { role: 'ai' as const, text: 'Wonderful! The next cohort starts on March 15th and runs for 12 weeks. It includes hands-on projects, career coaching, and job placement assistance. What aspect of the program interests you most?' },
      { role: 'user' as const, text: 'I\'m particularly interested in the job placement support. What\'s the success rate?' },
      { role: 'ai' as const, text: 'Excellent question! 87% of our graduates secure positions within 90 days, with an average starting salary of $85K. Would you like to schedule a call with an advisor to discuss your career goals?' },
    ],
  },
};

export function LiveDemoSection({ industry, onClose }: LiveDemoSectionProps) {
  const [waveformState, setWaveformState] = useState<'idle' | 'listening' | 'speaking'>('speaking');
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const data = industryData[industry];
  const displayedMessages = data.conversation.slice(0, currentMessageIndex + 1);

  useEffect(() => {
    const states: Array<'idle' | 'listening' | 'speaking'> = ['speaking', 'listening', 'speaking', 'listening'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % states.length;
      setWaveformState(states[currentIndex]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (currentMessageIndex < data.conversation.length - 1) {
      const timer = setTimeout(() => {
        setCurrentMessageIndex(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentMessageIndex, data.conversation.length]);

  useEffect(() => {
    // Scroll to demo section
    const element = document.getElementById('live-demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <section id="live-demo" className="relative px-4 md:px-6 pt-4 md:pt-8 pb-16 md:pb-20">
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Close button */}
        <div className="flex justify-end mb-6">
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 light:bg-gray-100 border border-white/10 light:border-gray-200 text-gray-300 light:text-gray-700 hover:bg-white/10 light:hover:bg-gray-200 transition-all text-sm"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Close Demo</span>
            <span className="sm:hidden">Close</span>
          </button>
        </div>

        {/* Demo Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard hover={false} className="p-4 md:p-8">
            {/* Header */}
            <div className="mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-bold text-white light:text-gray-900 mb-2">{data.title}</h3>
              <p className="text-sm md:text-base text-gray-400 light:text-gray-600">{data.subtitle}</p>
            </div>

            {/* Call Status */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10 light:border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-gray-300 light:text-gray-700 capitalize">{waveformState}</span>
              </div>
              <div className="h-4 w-px bg-white/10 light:bg-gray-300" />
              <span className="text-sm text-gray-400 light:text-gray-600">Live Call</span>
            </div>

            {/* Waveform */}
            <div className="mb-8 p-6 rounded-xl bg-gradient-to-br from-purple-950/30 to-blue-950/30 light:from-purple-100/50 light:to-blue-100/50 border border-purple-500/20 light:border-purple-300">
              <div className="flex items-center gap-4 mb-4">
                {waveformState === 'listening' ? (
                  <Mic className="w-6 h-6 text-blue-400 light:text-blue-600 animate-pulse" />
                ) : (
                  <Volume2 className="w-6 h-6 text-purple-400 light:text-purple-600 animate-pulse" />
                )}
                <span className="text-white light:text-gray-900 text-sm">
                  {waveformState === 'listening' ? 'Listening to customer...' : waveformState === 'speaking' ? 'AI Agent speaking...' : 'Idle'}
                </span>
              </div>
              <div className="w-full h-24">
                <VoiceWaveform
                  className="w-full h-full"
                  isActive={true}
                  bars={80}
                  state={waveformState}
                />
              </div>
            </div>

            {/* Live Transcript */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <h4 className="text-white light:text-gray-900 text-sm font-medium mb-4">Live Transcript</h4>
              {displayedMessages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.role === 'ai' ? -30 : 30, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`
                      max-w-[80%] px-4 py-3 rounded-2xl
                      ${msg.role === 'ai'
                        ? 'bg-gradient-to-br from-purple-600/20 to-blue-600/20 light:from-purple-50 light:to-blue-50 border border-purple-500/30 light:border-purple-200 text-white light:text-gray-900'
                        : 'bg-white/5 light:bg-gray-100 border border-white/10 light:border-gray-200 text-gray-300 light:text-gray-700'
                      }
                    `}
                  >
                    <div className="text-xs opacity-60 mb-1">
                      {msg.role === 'ai' ? 'AI Agent' : 'Customer'}
                    </div>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {currentMessageIndex < data.conversation.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-3 rounded-2xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 light:from-purple-50 light:to-blue-50 border border-purple-500/30 light:border-purple-200">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-purple-400 light:bg-purple-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-purple-400 light:bg-purple-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-purple-400 light:bg-purple-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Info footer */}
            <div className="mt-8 pt-6 border-t border-white/10 light:border-gray-200">
              <p className="text-sm text-gray-400 light:text-gray-600 text-center">
                This is a simulated demo showing AI capabilities
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
