import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';

export function MovingLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    interface Line {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      opacity: number;
      thickness: number;
    }

    const lines: Line[] = [];
    const lineCount = 80;

    // Initialize lines
    for (let i = 0; i < lineCount; i++) {
      lines.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: Math.random() * 100 + 50,
        speed: Math.random() * 1.5 + 0.5,
        angle: Math.random() * 360,
        opacity: Math.random() * 0.3 + 0.1,
        thickness: Math.random() * 1.5 + 0.5,
      });
    }

    let animationId: number;

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      lines.forEach((line) => {
        // Calculate line endpoints
        const endX = line.x + Math.cos((line.angle * Math.PI) / 180) * line.length;
        const endY = line.y + Math.sin((line.angle * Math.PI) / 180) * line.length;

        // Draw line
        ctx.beginPath();
        const gradient = ctx.createLinearGradient(line.x, line.y, endX, endY);
        gradient.addColorStop(0, `rgba(139, 92, 246, 0)`);
        gradient.addColorStop(0.5, `rgba(139, 92, 246, ${line.opacity})`);
        gradient.addColorStop(1, `rgba(59, 130, 246, 0)`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = line.thickness;
        ctx.lineCap = 'round';
        ctx.moveTo(line.x, line.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Move line
        line.x += Math.cos((line.angle * Math.PI) / 180) * line.speed;
        line.y += Math.sin((line.angle * Math.PI) / 180) * line.speed;

        // Wrap around screen
        if (line.x > canvas.width + line.length) line.x = -line.length;
        if (line.x < -line.length) line.x = canvas.width + line.length;
        if (line.y > canvas.height + line.length) line.y = -line.length;
        if (line.y < -line.length) line.y = canvas.height + line.length;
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none opacity-40 light:opacity-20"
      style={{ zIndex: 2 }}
    />
  );
}
