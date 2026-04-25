import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { VoiceWaveform } from './VoiceWaveform';
import { Phone, Volume2, Mic, ArrowLeft, PhoneOff } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { IndustryType } from './DemoSelector';

interface VoiceAgentDemoProps {
  industry: IndustryType;
  onBack: () => void;
}

interface Message {
  role: 'ai' | 'user';
  text: string;
  timestamp?: string;
}

const industryData = {
  healthcare: {
    title: 'Healthcare Demo',
    subtitle: 'Patient Appointment Scheduling',
    gradient: 'from-pink-500 to-rose-500',
    conversation: [
      { role: 'ai' as const, text: 'Hello! This is Sarah from Wellness Medical Clinic. Am I speaking with John Davis?', timestamp: '2:14 PM' },
      { role: 'user' as const, text: 'Yes, this is John.', timestamp: '2:14 PM' },
      { role: 'ai' as const, text: 'Great! I\'m calling to confirm your annual checkup appointment scheduled for next Tuesday at 10 AM with Dr. Martinez. Will you be able to make it?', timestamp: '2:14 PM' },
      { role: 'user' as const, text: 'Actually, I need to reschedule. Can we do it on Wednesday afternoon instead?', timestamp: '2:15 PM' },
      { role: 'ai' as const, text: 'Of course! Let me check our availability. I have Wednesday at 2 PM or 4 PM with Dr. Martinez. Which works better for you?', timestamp: '2:15 PM' },
      { role: 'user' as const, text: '2 PM would be perfect.', timestamp: '2:15 PM' },
      { role: 'ai' as const, text: 'Excellent! I\'ve rescheduled your appointment to Wednesday at 2 PM. You\'ll receive a confirmation text shortly. Is there anything else I can help you with today?', timestamp: '2:15 PM' },
    ],
  },
  ecommerce: {
    title: 'E-commerce Demo',
    subtitle: 'Cart Recovery Assistance',
    gradient: 'from-blue-500 to-cyan-500',
    conversation: [
      { role: 'ai' as const, text: 'Hi! This is Alex from StyleHub. I noticed you left some items in your cart earlier today. I wanted to see if I could help you complete your purchase!', timestamp: '3:42 PM' },
      { role: 'user' as const, text: 'Oh yes, I was looking at those running shoes but wasn\'t sure about the size.', timestamp: '3:42 PM' },
      { role: 'ai' as const, text: 'I completely understand! Based on your previous orders, you typically wear size 10. The Nike Air Zoom you were looking at runs true to size. Would you like me to add size 10 to your order?', timestamp: '3:42 PM' },
      { role: 'user' as const, text: 'That sounds good. How much would the total be?', timestamp: '3:43 PM' },
      { role: 'ai' as const, text: 'Great choice! The total would be $129.99, and since you\'re a VIP member, you get free express shipping. Plus, I can apply a 10% discount code "COMEBACK10" - bringing it down to $116.99. Would you like to proceed?', timestamp: '3:43 PM' },
      { role: 'user' as const, text: 'Yes, that works for me!', timestamp: '3:43 PM' },
      { role: 'ai' as const, text: 'Perfect! I\'ve added the shoes to your cart with the discount applied. You can complete your purchase using the same payment method from your last order. Your items will arrive within 2 business days!', timestamp: '3:43 PM' },
    ],
  },
  education: {
    title: 'Education Demo',
    subtitle: 'Course Enrollment Support',
    gradient: 'from-purple-500 to-indigo-500',
    conversation: [
      { role: 'ai' as const, text: 'Good afternoon! This is Emily from Tech Academy. I\'m calling regarding your interest in our Data Science bootcamp. Do you have a few minutes to chat?', timestamp: '11:23 AM' },
      { role: 'user' as const, text: 'Yes, I do. I was browsing the course details yesterday.', timestamp: '11:23 AM' },
      { role: 'ai' as const, text: 'Wonderful! The next cohort starts on March 15th and runs for 12 weeks. It includes hands-on projects, career coaching, and job placement assistance. What aspect of the program interests you most?', timestamp: '11:24 AM' },
      { role: 'user' as const, text: 'I\'m particularly interested in the job placement support. What\'s the success rate?', timestamp: '11:24 AM' },
      { role: 'ai' as const, text: 'Excellent question! 87% of our graduates secure positions within 90 days, with an average starting salary of $85K. We also offer a money-back guarantee if you don\'t land a job within 6 months. Would you like to schedule a call with an advisor to discuss your career goals?', timestamp: '11:24 AM' },
      { role: 'user' as const, text: 'That sounds promising. Yes, I\'d like to speak with an advisor.', timestamp: '11:25 AM' },
      { role: 'ai' as const, text: 'Perfect! I can schedule you for tomorrow at 2 PM or Thursday at 10 AM with our senior advisor, Mark. Which time works better for you?', timestamp: '11:25 AM' },
    ],
  },
};

export function VoiceAgentDemo({ industry, onBack }: VoiceAgentDemoProps) {
  const [waveformState, setWaveformState] = useState<'idle' | 'listening' | 'speaking'>('speaking');
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [isCallActive, setIsCallActive] = useState(true);

  const data = industryData[industry];
  const displayedMessages = data.conversation.slice(0, currentMessageIndex + 1);

  useEffect(() => {
    const states: Array<'idle' | 'listening' | 'speaking'> = ['speaking', 'listening', 'speaking', 'listening'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (isCallActive) {
        currentIndex = (currentIndex + 1) % states.length;
        setWaveformState(states[currentIndex]);
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isCallActive]);

  useEffect(() => {
    if (currentMessageIndex < data.conversation.length - 1) {
      const timer = setTimeout(() => {
        setCurrentMessageIndex(prev => prev + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentMessageIndex, data.conversation.length]);

  const handleEndCall = () => {
    setIsCallActive(false);
    setWaveformState('idle');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-32 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={onBack}
          className="mb-12 flex items-center gap-2 text-gray-400 light:text-gray-600 hover:text-white light:hover:text-gray-900 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to industries</span>
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className={`text-4xl md:text-5xl mb-4 bg-gradient-to-r ${data.gradient} bg-clip-text text-transparent`}>
            {data.title}
          </h2>
          <p className="text-xl text-gray-300 light:text-gray-700">
            {data.subtitle}
          </p>
        </motion.div>

        {/* Demo Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <GlassCard hover={false} className="p-8">
            {/* Call Status Bar */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10 light:border-gray-200">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-green-500" />
                  <span className="text-white light:text-[#0F172A] font-medium">Live Call</span>
                </div>
                <div className="h-4 w-px bg-white/10 light:bg-gray-300" />
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isCallActive ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
                  <span className="text-gray-400 light:text-gray-600 text-sm capitalize">{waveformState}</span>
                </div>
              </div>
              <button
                onClick={handleEndCall}
                disabled={!isCallActive}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 light:bg-red-100 border border-red-500/30 light:border-red-300 text-red-400 light:text-red-700 hover:bg-red-500/30 light:hover:bg-red-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <PhoneOff className="w-4 h-4" />
                <span className="text-sm">End Call</span>
              </button>
            </div>

            {/* Waveform Visualization */}
            <div className="mb-8 p-6 rounded-xl bg-gradient-to-br from-purple-950/30 to-blue-950/30 light:from-purple-100/50 light:to-blue-100/50 border border-purple-500/20 light:border-purple-300">
              <div className="flex items-center gap-4 mb-4">
                {waveformState === 'listening' ? (
                  <Mic className="w-6 h-6 text-blue-400 light:text-blue-600 animate-pulse" />
                ) : (
                  <Volume2 className="w-6 h-6 text-purple-400 light:text-purple-600 animate-pulse" />
                )}
                <span className="text-white light:text-[#0F172A] text-sm">
                  {waveformState === 'listening' ? 'Listening to customer...' : waveformState === 'speaking' ? 'AI Agent speaking...' : 'Idle'}
                </span>
              </div>
              <div className="w-full h-28">
                <VoiceWaveform
                  className="w-full h-full"
                  isActive={isCallActive}
                  bars={80}
                  state={waveformState}
                />
              </div>
            </div>

            {/* Conversation Transcript */}
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <h4 className="text-white light:text-[#0F172A] text-sm font-medium mb-4">Live Transcript</h4>
              {displayedMessages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.role === 'ai' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-400 light:text-gray-600">
                        {msg.role === 'ai' ? 'AI Agent' : 'Customer'}
                      </span>
                      {msg.timestamp && (
                        <span className="text-xs text-gray-500 light:text-gray-500">{msg.timestamp}</span>
                      )}
                    </div>
                    <div
                      className={`
                        px-4 py-3 rounded-2xl inline-block
                        ${msg.role === 'ai'
                          ? `bg-gradient-to-br ${data.gradient}/20 light:from-purple-50 light:to-blue-50 border border-purple-500/30 light:border-purple-200 text-white light:text-[#0F172A]`
                          : 'bg-white/5 light:bg-gray-100 border border-white/10 light:border-gray-200 text-gray-300 light:text-gray-700'
                        }
                      `}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isCallActive && currentMessageIndex < data.conversation.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className={`px-4 py-3 rounded-2xl bg-gradient-to-br ${data.gradient}/20 light:from-purple-50 light:to-blue-50 border border-purple-500/30 light:border-purple-200`}>
                    <div className="flex gap-1">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${data.gradient} animate-bounce`} style={{ animationDelay: '0ms' }} />
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${data.gradient} animate-bounce`} style={{ animationDelay: '150ms' }} />
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${data.gradient} animate-bounce`} style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Info footer */}
            <div className="mt-8 pt-6 border-t border-white/10 light:border-gray-200 flex items-center justify-between">
              <p className="text-sm text-gray-400 light:text-gray-600">
                This is a simulated demo showing AI capabilities
              </p>
              {!isCallActive && (
                <span className="text-sm text-red-400 light:text-red-600">Call ended</span>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
