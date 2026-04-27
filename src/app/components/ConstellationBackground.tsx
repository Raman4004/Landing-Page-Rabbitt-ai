import { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let logicalWidth = window.innerWidth;
    let logicalHeight = window.innerHeight;

    const resizeCanvas = () => {
      logicalWidth = window.innerWidth;
      logicalHeight = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(logicalWidth * ratio);
      canvas.height = Math.floor(logicalHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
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
    const area = window.innerWidth * window.innerHeight;
    const densityFactor = prefersReducedMotion ? 0.000035 : 0.000055;
    const starCount = Math.max(35, Math.min(120, Math.round(area * densityFactor)));
    const maxDistance = 150;

    // Create stars
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * logicalWidth,
        y: Math.random() * logicalHeight,
        vx: (Math.random() - 0.5) * (prefersReducedMotion ? 0.14 : 0.28),
        vy: (Math.random() - 0.5) * (prefersReducedMotion ? 0.14 : 0.28),
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.5,
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * (prefersReducedMotion ? 0.007 : 0.016) + 0.005,
      });
    }

    let animationId: number;
    let isDocumentHidden = false;

    const animate = () => {
      if (isDocumentHidden) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      // Update and draw stars
      stars.forEach((star, i) => {
        // Update twinkle
        star.twinkle += star.twinkleSpeed;
        const twinkleEffect = Math.sin(star.twinkle) * 0.3 + 0.7;

        // Move star
        star.x += star.vx;
        star.y += star.vy;

        // Bounce off edges
        if (star.x < 0 || star.x > logicalWidth) star.vx *= -1;
        if (star.y < 0 || star.y > logicalHeight) star.vy *= -1;

        // Keep in bounds
        star.x = Math.max(0, Math.min(logicalWidth, star.x));
        star.y = Math.max(0, Math.min(logicalHeight, star.y));

        // Draw constellation lines
        stars.slice(i + 1).forEach((otherStar) => {
          const dx = otherStar.x - star.x;
          const dy = otherStar.y - star.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * (theme === 'dark' ? 0.3 : 0.08);
            ctx.beginPath();
            ctx.strokeStyle = theme === 'dark'
              ? `rgba(168, 85, 247, ${opacity})`
              : `rgba(59, 130, 246, ${opacity})`;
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
            : `rgba(59, 130, 246, ${star.opacity * twinkleEffect * 0.18})`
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

    const handleVisibilityChange = () => {
      isDocumentHidden = document.hidden;
    };

    document.addEventListener('visibilitychange', handleVisibilityChange, { passive: true });
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [theme, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none opacity-70 light:opacity-18"
      style={{ zIndex: 1 }}
    />
  );
}
