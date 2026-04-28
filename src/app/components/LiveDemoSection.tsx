import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { VoiceWaveform } from './VoiceWaveform';
import { Volume2, Mic, X, Play, Pause, Square } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import type { IndustryType } from './IndustrySelector';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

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
  const [waveformState, setWaveformState] = useState<'idle' | 'listening' | 'speaking'>('idle');
  const [currentMessageIndex, setCurrentMessageIndex] = useState(-1);
  const [demoMode, setDemoMode] = useState<'stopped' | 'running' | 'paused'>('stopped');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const transcriptRef = useRef<HTMLDivElement>(null);

  const data = industryData[industry];
  const displayedMessages = currentMessageIndex >= 0
    ? data.conversation.slice(0, currentMessageIndex + 1)
    : [];
  const isConversationComplete = currentMessageIndex >= data.conversation.length - 1 && currentMessageIndex >= 0;

  const handleStart = () => {
    setDemoMode('running');
    setWaveformState('speaking');
    setCurrentMessageIndex((prev) => (prev < 0 ? 0 : prev));
  };

  const handlePause = () => {
    setDemoMode('paused');
    setWaveformState('idle');
  };

  const handleEnd = () => {
    setDemoMode('stopped');
    setWaveformState('idle');
    setCurrentMessageIndex(-1);
    setElapsedSeconds(0);
  };

  useEffect(() => {
    if (demoMode !== 'running') {
      return;
    }

    const states: Array<'idle' | 'listening' | 'speaking'> = ['speaking', 'listening', 'speaking', 'listening'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % states.length;
      setWaveformState(states[currentIndex]);
    }, prefersReducedMotion ? 4200 : 3500);

    return () => clearInterval(interval);
  }, [demoMode, prefersReducedMotion]);

  useEffect(() => {
    if (demoMode !== 'running') {
      return;
    }

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [demoMode]);

  useEffect(() => {
    if (demoMode !== 'running') {
      return;
    }

    if (currentMessageIndex < 0) {
      setCurrentMessageIndex(0);
      return;
    }

    if (currentMessageIndex < data.conversation.length - 1) {
      const timer = setTimeout(() => {
        setCurrentMessageIndex((prev) => prev + 1);
      }, prefersReducedMotion ? 3600 : 3000);

      return () => clearTimeout(timer);
    }

    setWaveformState('idle');
  }, [currentMessageIndex, data.conversation.length, demoMode, prefersReducedMotion]);

  useEffect(() => {
    setDemoMode('stopped');
    setWaveformState('idle');
    setCurrentMessageIndex(-1);
    setElapsedSeconds(0);
  }, [industry]);

  useEffect(() => {
    const transcriptContainer = transcriptRef.current;
    if (!transcriptContainer) {
      return;
    }

    transcriptContainer.scrollTo({
      top: transcriptContainer.scrollHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [displayedMessages.length, prefersReducedMotion]);

  useEffect(() => {
    // Scroll to demo section
    const element = document.getElementById('live-demo');
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [prefersReducedMotion]);

  return (
    <section id="live-demo" className="relative px-4 md:px-6 pt-4 md:pt-8 pb-16 md:pb-20 scroll-mt-28" aria-labelledby="live-demo-heading">
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Close button */}
        <div className="flex justify-end mb-6">
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 light:bg-[#edf4ff] border border-white/10 light:border-[#c9dbff] text-gray-300 light:text-[#050e21] hover:bg-white/10 light:hover:bg-[#e3eeff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors text-sm"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Close Demo</span>
            <span className="sm:hidden">Close</span>
          </button>
        </div>

        {/* Demo Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard hover={false} className="p-4 md:p-8 dark:bg-white/5 dark:border-white/10 dark:shadow-[0_16px_40px_-20px_rgba(2,6,23,0.5)] light:bg-[linear-gradient(155deg,#f9fbff_0%,#eef4ff_44%,#e8f0ff_100%)] light:border-[#c8dafc] light:shadow-[0_20px_65px_rgba(5,14,33,0.12)]">
            {/* Header */}
            <div className="mb-6 md:mb-8">
              <h3 id="live-demo-heading" className="text-xl md:text-2xl font-bold text-white light:text-[#050e21] mb-2">{data.title}</h3>
              <p className="text-sm md:text-base text-gray-400 light:text-[#294063]">{data.subtitle}</p>
            </div>

            {/* Call Status */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/10 light:border-gray-200" role="status" aria-live="polite">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${demoMode === 'running'
                    ? 'bg-green-500 animate-pulse shadow-[0_0_0_6px_rgba(34,197,94,0.18)]'
                    : demoMode === 'paused'
                      ? 'bg-amber-500'
                      : 'bg-slate-400'
                    }`}
                />
                <span className="text-sm text-gray-300 light:text-[#1b2f52] capitalize">
                  {demoMode === 'running' ? waveformState : demoMode}
                </span>
              </div>
              <div className="h-4 w-px bg-white/10 light:bg-gray-300" />
              <span className="text-sm text-gray-400 light:text-[#30476a]">Live Call Demo</span>
              <div className="h-4 w-px bg-white/10 light:bg-gray-300" />
              <span className="text-sm text-gray-400 light:text-[#30476a] tabular-nums">
                {new Date(elapsedSeconds * 1000).toISOString().slice(14, 19)}
              </span>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between text-xs text-slate-500 dark:text-gray-400 light:text-[#3b5275]">
                <span>Conversation Progress</span>
                <span>{Math.max(0, currentMessageIndex + 1)}/{data.conversation.length} lines</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#0062ff] to-cyan-400"
                  animate={{ width: `${Math.max(0, ((currentMessageIndex + 1) / data.conversation.length) * 100)}%` }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
                />
              </div>
            </div>

            {/* Demo Controls */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={handleStart}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0062ff] light:bg-[#050e21] text-white text-sm font-medium hover:bg-[#0056e0] light:hover:bg-[#0a1a3a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors"
                aria-pressed={demoMode === 'running'}
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                {demoMode === 'paused' ? 'Resume Speaking' : 'Start Speaking'}
              </button>
              <button
                type="button"
                onClick={handlePause}
                disabled={demoMode !== 'running'}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/20 text-slate-700 dark:text-gray-200 light:text-[#050e21] text-sm font-medium hover:bg-slate-200 dark:hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-pressed={demoMode === 'paused'}
              >
                <Pause className="w-4 h-4" aria-hidden="true" />
                Pause
              </button>
              <button
                type="button"
                onClick={handleEnd}
                disabled={demoMode === 'stopped' && currentMessageIndex < 0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/20 text-slate-700 dark:text-gray-200 light:text-[#050e21] text-sm font-medium hover:bg-slate-200 dark:hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Square className="w-4 h-4" aria-hidden="true" />
                End
              </button>
            </div>

            {/* Waveform */}
            <div className="mb-8 p-6 rounded-xl bg-gradient-to-br from-blue-950/30 to-slate-950/30 dark:bg-none dark:bg-white/5 border border-blue-500/20 dark:border-white/10 light:from-[#eaf1ff] light:to-[#dee9ff] light:border-[#bad1ff]">
              <div className="flex items-center gap-4 mb-4">
                {waveformState === 'listening' ? (
                  <Mic className="w-6 h-6 text-blue-400 light:text-blue-600 animate-pulse" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-6 h-6 text-blue-400 light:text-blue-600 animate-pulse" aria-hidden="true" />
                )}
                <span className="text-white light:text-[#050e21] text-sm">
                  {demoMode === 'stopped'
                    ? 'Press Start to run the conversation'
                    : waveformState === 'listening'
                      ? 'Listening to customer...'
                      : waveformState === 'speaking'
                        ? 'AI Agent speaking...'
                        : 'Demo paused'}
                </span>
              </div>
              <div className="w-full h-24">
                <VoiceWaveform
                  className="w-full h-full"
                  isActive={demoMode === 'running'}
                  bars={80}
                  state={waveformState}
                />
              </div>
            </div>

            {/* Live Transcript */}
            <div ref={transcriptRef} className="space-y-4 max-h-96 overflow-y-auto pr-1" role="log" aria-live="polite" aria-relevant="additions text">
              <h4 className="text-white light:text-[#050e21] text-sm font-medium mb-4">Live Transcript</h4>
              {displayedMessages.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-white/15 p-4 text-sm text-slate-600 dark:text-gray-400 light:text-[#31486b] dark:bg-white/5">
                  Start the demo to see the conversation flow in real time.
                </div>
              )}
              {displayedMessages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: msg.role === 'ai' ? -30 : 30, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.6,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`
                      max-w-[80%] px-4 py-3 rounded-2xl
                      ${msg.role === 'ai'
                        ? 'bg-gradient-to-br from-blue-600/20 to-slate-600/20 light:from-[#edf4ff] light:to-[#e3edff] border border-blue-500/30 light:border-[#c2d6ff] text-white light:text-[#050e21]'
                        : 'bg-white/5 light:bg-[#f3f7ff] border border-white/10 light:border-[#d1e1ff] text-gray-300 light:text-[#24395d]'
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
              {demoMode === 'running' && currentMessageIndex >= 0 && currentMessageIndex < data.conversation.length - 1 && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-3 rounded-2xl bg-gradient-to-br from-blue-600/20 to-slate-600/20 light:from-[#edf4ff] light:to-[#e3edff] border border-blue-500/30 light:border-[#c2d6ff]">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-blue-400 light:bg-blue-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 rounded-full bg-blue-400 light:bg-blue-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 rounded-full bg-blue-400 light:bg-blue-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Info footer */}
            <div className="mt-8 pt-6 border-t border-white/10 light:border-gray-200">
              <p className="text-sm text-gray-400 light:text-[#3a5073] text-center">
                {isConversationComplete
                  ? 'Conversation complete. You can pause or end, or start again anytime.'
                  : 'This is a simulated demo showing AI capabilities'}
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
