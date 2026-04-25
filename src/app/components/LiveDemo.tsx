import { motion } from 'motion/react';
import { GlassCard } from './GlassCard';
import { VoiceWaveform } from './VoiceWaveform';
import { Volume2, Mic } from 'lucide-react';
import { useState, useEffect } from 'react';

export function LiveDemo() {
  const [waveformState, setWaveformState] = useState<'idle' | 'listening' | 'speaking'>('speaking');

  useEffect(() => {
    const states: Array<'idle' | 'listening' | 'speaking'> = ['speaking', 'listening', 'speaking'];
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % states.length;
      setWaveformState(states[currentIndex]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  const isListening = waveformState === 'listening';

  const conversation = [
    { speaker: 'AI', text: 'Hello! I noticed you left some items in your cart. Can I help you complete your purchase?', time: '2:34 PM' },
    { speaker: 'Customer', text: 'Yes, I was looking at the blue running shoes but wasn\'t sure about the size.', time: '2:35 PM' },
    { speaker: 'AI', text: 'I can help with that! Based on your previous orders, you typically wear size 10. Would you like me to add those to your order?', time: '2:35 PM' }
  ];

  return (
    <div className="py-32 px-6 bg-gradient-to-b from-transparent via-purple-950/10 light:via-pink-100/30 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl mb-6 bg-gradient-to-r from-white to-purple-400 light:from-[#0F172A] light:via-[#1E293B] light:to-purple-600 bg-clip-text text-transparent">
            See It In Action
          </h2>
          <p className="text-xl text-[#A1A1AA] light:text-[#64748B] max-w-3xl mx-auto">
            Watch a live demo of our AI voice agent in a cart recovery scenario
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px", amount: 0.3 }}
          transition={{ duration: 0.9, type: "spring", stiffness: 80, damping: 15 }}
        >
          <GlassCard hover={false} className="max-w-4xl mx-auto p-8">
            {/* Status bar */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5 light:border-blue-100">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-blue-500 animate-pulse' : 'bg-purple-500 animate-pulse'}`} />
                  <span className="text-white light:text-[#0F172A]">{isListening ? 'Listening' : 'Speaking'}</span>
                </div>
                <div className="h-4 w-px bg-white/10 light:bg-blue-200" />
                <span className="text-[#A1A1AA] light:text-[#64748B] text-sm">Cart Recovery Call</span>
              </div>
              <div className="flex gap-2">
                <div className="px-3 py-1 rounded-full bg-green-500/20 light:bg-green-100 border border-green-500/30 light:border-green-300">
                  <span className="text-green-400 light:text-green-700 text-sm">Connected</span>
                </div>
              </div>
            </div>

            {/* Waveform visualization */}
            <div className="mb-8 p-6 rounded-xl bg-gradient-to-br from-blue-950/30 to-purple-950/30 light:from-blue-100/50 light:to-purple-100/50 border border-blue-500/20 light:border-blue-300">
              <div className="flex items-center gap-4 mb-4">
                {isListening ? (
                  <Mic className="w-6 h-6 text-blue-400 light:text-blue-600 animate-pulse" />
                ) : (
                  <Volume2 className="w-6 h-6 text-purple-400 light:text-purple-600 animate-pulse" />
                )}
                <span className="text-white light:text-[#0F172A] text-sm capitalize">Voice Activity - {waveformState}</span>
              </div>
              <div className="w-full h-28">
                <VoiceWaveform className="w-full h-full" isActive={true} bars={80} state={waveformState} />
              </div>
            </div>

            {/* Conversation transcript */}
            <div className="space-y-4">
              <h4 className="text-white light:text-[#0F172A] text-sm mb-4">Transcript</h4>
              {conversation.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: msg.speaker === 'AI' ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2, type: "spring", stiffness: 100 }}
                  className={`flex ${msg.speaker === 'Customer' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[75%] ${msg.speaker === 'Customer' ? 'text-right' : 'text-left'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-[#A1A1AA] light:text-[#64748B]">{msg.speaker}</span>
                      <span className="text-xs text-[#A1A1AA]/50 light:text-[#64748B]/50">{msg.time}</span>
                    </div>
                    <div
                      className={`
                        px-4 py-3 rounded-2xl inline-block
                        ${msg.speaker === 'AI'
                          ? 'bg-gradient-to-br from-blue-600/20 to-purple-600/20 light:from-blue-50 light:to-purple-50 border border-blue-500/30 light:border-blue-200 text-white light:text-[#0F172A]'
                          : 'bg-white/5 light:bg-gray-100 border border-white/10 light:border-gray-200 text-[#A1A1AA] light:text-[#64748B]'
                        }
                      `}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
