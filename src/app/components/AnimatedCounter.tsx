import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    // Extract numeric value
    const numericMatch = value.match(/[\d,]+\.?\d*/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const numericPart = numericMatch[0].replace(/,/g, '');
    const targetValue = parseFloat(numericPart);
    const prefix = value.substring(0, numericMatch.index);
    const suffix = value.substring((numericMatch.index || 0) + numericMatch[0].length);
    const hasDecimal = numericPart.includes('.');
    const hasCommas = value.includes(',');

    let currentValue = 0;
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = targetValue / steps;
    const stepDuration = duration / steps;

    const timer = setInterval(() => {
      currentValue += increment;
      if (currentValue >= targetValue) {
        currentValue = targetValue;
        clearInterval(timer);
      }

      let formattedValue = hasDecimal
        ? currentValue.toFixed(1)
        : Math.floor(currentValue).toString();

      if (hasCommas && currentValue >= 1000) {
        formattedValue = parseInt(formattedValue).toLocaleString();
      }

      setDisplayValue(prefix + formattedValue + suffix);
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className={className}
    >
      {displayValue}
    </motion.div>
  );
}
