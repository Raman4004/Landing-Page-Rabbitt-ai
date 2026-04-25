import { motion } from 'motion/react';
import { useMemo } from 'react';
import { useIsMobile } from './ui/use-mobile';

export function WhiteParticles() {
  const isMobile = useIsMobile();

  // Create multiple layers of white particles
  const layers = [
    { count: isMobile ? 24 : 60, speedRange: [18, 28], sizeRange: [0.8, 2.4], opacityRange: [0.25, 0.55] },
    { count: isMobile ? 16 : 40, speedRange: [28, 40], sizeRange: [0.4, 1.8], opacityRange: [0.3, 0.65] },
    { count: isMobile ? 8 : 24, speedRange: [40, 55], sizeRange: [0.3, 1.2], opacityRange: [0.35, 0.75] },
  ];

  const allParticles = useMemo(
    () =>
      layers.flatMap((layer, layerIndex) =>
        Array.from({ length: layer.count }, (_, i) => ({
          id: `${layerIndex}-${i}`,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * (layer.sizeRange[1] - layer.sizeRange[0]) + layer.sizeRange[0],
          duration: Math.random() * (layer.speedRange[1] - layer.speedRange[0]) + layer.speedRange[0],
          delay: Math.random() * 10,
          opacity: Math.random() * (layer.opacityRange[1] - layer.opacityRange[0]) + layer.opacityRange[0],
          layer: layerIndex,
        }))
      ),
    [isMobile]
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 2 }}>
      {allParticles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white light:bg-blue-400"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            filter: particle.size > 2 ? 'blur(0.5px)' : 'none',
            boxShadow: particle.size > 1.5 ? '0 0 8px rgba(255,255,255,0.8)' : 'none',
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [particle.opacity, particle.opacity * 1.5, particle.opacity * 0.5, particle.opacity],
            scale: [1, 1.3, 0.8, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
