import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY < 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2"
    >
      <span className="text-xs text-[#A1A1AA] light:text-[#64748B] uppercase tracking-wider">
        Scroll to explore
      </span>
      <motion.div
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-8 h-8 rounded-full bg-blue-500/20 light:bg-blue-500/30 border border-blue-500/40 light:border-blue-500/50 flex items-center justify-center"
      >
        <ChevronDown className="w-5 h-5 text-blue-400 light:text-blue-600" />
      </motion.div>
    </motion.div>
  );
}
