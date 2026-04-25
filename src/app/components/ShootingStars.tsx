import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface ShootingStar {
  id: number;
  startX: number;
  startY: number;
  angle: number;
  duration: number;
  delay: number;
}

export function ShootingStars() {
  const [stars, setStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    // Create initial shooting stars
    const initialStars = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      startX: Math.random() * 100,
      startY: Math.random() * 50,
      angle: Math.random() * 45 + 135,
      duration: Math.random() * 2 + 1.5,
      delay: Math.random() * 15,
    }));
    setStars(initialStars);

    // Add new shooting stars periodically
    const interval = setInterval(() => {
      setStars((prev) => [
        ...prev.slice(-20), // Keep last 20 stars
        {
          id: Date.now(),
          startX: Math.random() * 100,
          startY: Math.random() * 50,
          angle: Math.random() * 45 + 135,
          duration: Math.random() * 2 + 1.5,
          delay: 0,
        },
      ]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 3 }}>
      {stars.map((star) => {
        const distance = 500;
        const endX = star.startX + Math.cos((star.angle * Math.PI) / 180) * distance;
        const endY = star.startY + Math.sin((star.angle * Math.PI) / 180) * distance;

        return (
          <motion.div
            key={star.id}
            className="absolute"
            style={{
              left: `${star.startX}%`,
              top: `${star.startY}%`,
            }}
            initial={{ opacity: 0 }}
            animate={{
              x: [0, endX],
              y: [0, endY],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              repeatDelay: 10,
              ease: 'easeOut',
            }}
          >
            {/* Shooting star trail */}
            <div
              className="absolute"
              style={{
                width: '120px',
                height: '2.5px',
                background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(168,85,247,0.9) 30%, rgba(255,255,255,0.9) 60%, rgba(255,255,255,0) 100%)',
                transform: `rotate(${star.angle}deg)`,
                transformOrigin: 'left center',
                filter: 'blur(1px)',
                boxShadow: '0 0 12px rgba(168,85,247,0.6), 0 0 20px rgba(255,255,255,0.4)',
              }}
            />
            {/* Star head */}
            <div
              className="absolute w-2.5 h-2.5 rounded-full bg-white"
              style={{
                boxShadow: '0 0 12px rgba(255,255,255,1), 0 0 24px rgba(168,85,247,0.8), 0 0 36px rgba(168,85,247,0.5)',
                filter: 'blur(0.3px)',
              }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
