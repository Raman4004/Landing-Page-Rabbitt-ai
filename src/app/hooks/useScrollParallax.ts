import { useEffect, useRef, useState } from 'react';

interface ParallaxOptions {
  speed?: number; // 0.1 to 1, lower is slower
  direction?: 'up' | 'down';
}

export function useScrollParallax({ speed = 0.5, direction = 'up' }: ParallaxOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const parallaxOffset = scrollProgress * 100 * speed * (direction === 'up' ? -1 : 1);

      setOffset(parallaxOffset);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction]);

  return { ref, offset };
}
