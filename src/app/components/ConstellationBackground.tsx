import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    interface Star {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      opacity: number;
      twinkle: number;
      twinkleSpeed: number;
    }

    const stars: Star[] = [];
    const starCount = 120;
    const maxDistance = 150;

    // Create stars
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.5,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw stars
      stars.forEach((star, i) => {
        // Update twinkle
        star.twinkle += star.twinkleSpeed;
        const twinkleEffect = Math.sin(star.twinkle) * 0.3 + 0.7;

        // Move star
        star.x += star.vx;
        star.y += star.vy;

        // Bounce off edges
        if (star.x < 0 || star.x > canvas.width) star.vx *= -1;
        if (star.y < 0 || star.y > canvas.height) star.vy *= -1;

        // Keep in bounds
        star.x = Math.max(0, Math.min(canvas.width, star.x));
        star.y = Math.max(0, Math.min(canvas.height, star.y));

        // Draw constellation lines
        stars.slice(i + 1).forEach((otherStar) => {
          const dx = otherStar.x - star.x;
          const dy = otherStar.y - star.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * (theme === 'dark' ? 0.3 : 0.2);
            ctx.beginPath();
            ctx.strokeStyle = theme === 'dark'
              ? `rgba(168, 85, 247, ${opacity})`
              : `rgba(100, 116, 139, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(star.x, star.y);
            ctx.lineTo(otherStar.x, otherStar.y);
            ctx.stroke();
          }
        });

        // Draw star
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

        // Gradient for glow
        const gradient = ctx.createRadialGradient(
          star.x, star.y, 0,
          star.x, star.y, star.radius * 3
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${star.opacity * twinkleEffect})`);
        gradient.addColorStop(
          0.5,
          theme === 'dark'
            ? `rgba(168, 85, 247, ${star.opacity * twinkleEffect * 0.6})`
            : `rgba(59, 130, 246, ${star.opacity * twinkleEffect * 0.35})`
        );
        gradient.addColorStop(1, theme === 'dark' ? 'rgba(168, 85, 247, 0)' : 'rgba(59, 130, 246, 0)');

        ctx.fillStyle = gradient;
        ctx.fill();

        // Bright core
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * twinkleEffect})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none opacity-70 light:opacity-35"
      style={{ zIndex: 1 }}
    />
  );
}
