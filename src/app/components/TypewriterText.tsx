import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TypewriterTextProps {
  texts: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function TypewriterText({ 
  texts, 
  className = '', 
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000 
}: TypewriterTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (texts.length === 0) {
      setCurrentText('');
      return;
    }

    if (prefersReducedMotion) {
      setCurrentText(texts[0]);
      return;
    }

    const fullText = texts[currentTextIndex];
    const isAtEnd = currentText === fullText;
    const isAtStart = currentText.length === 0;
    const delay = !isDeleting && isAtEnd ? pauseDuration : isDeleting ? deletingSpeed : typingSpeed;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (!isAtEnd) {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        } else {
          setIsDeleting(true);
        }
      } else {
        if (!isAtStart) {
          setCurrentText((prev) => prev.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed, deletingSpeed, pauseDuration, prefersReducedMotion]);

  return (
    <span className={className}>
      {currentText}
      {!prefersReducedMotion && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, repeatType: 'reverse' }}
          className="inline-block w-0.5 h-[0.9em] bg-current ml-1 align-middle"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
