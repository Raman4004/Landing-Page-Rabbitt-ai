import { useEffect, useRef } from 'react';

interface VoiceWaveformProps {
  bars?: number;
  isActive?: boolean;
  className?: string;
  state?: 'idle' | 'listening' | 'speaking';
}

export function VoiceWaveform({
  bars = 60,
  isActive = true,
  className = '',
  state = 'speaking'
}: VoiceWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();

    const width = canvas.getBoundingClientRect().width;
    const height = canvas.getBoundingClientRect().height;
    const barWidth = Math.max(3, width / bars);
    const gap = 2;
    const centerY = height / 2;

    let animationId: number;
    let phase = 0;

    const getAmplitude = (state: string) => {
      switch (state) {
        case 'idle': return 0.15;
        case 'listening': return 0.35;
        case 'speaking': return 0.65;
        default: return 0.5;
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const baseAmplitude = getAmplitude(state);

      for (let i = 0; i < bars; i++) {
        const x = i * (barWidth + gap);

        // Create varied wave patterns
        const frequency1 = 0.05 + (i / bars) * 0.08;
        const frequency2 = 0.03 + (i / bars) * 0.05;

        // Multiple sine waves for more natural look
        const wave1 = Math.sin(phase + i * frequency1);
        const wave2 = Math.sin(phase * 1.3 + i * frequency2);
        const wave3 = Math.sin(phase * 0.7 + i * 0.02);

        // Combine waves
        const combinedWave = (wave1 + wave2 * 0.5 + wave3 * 0.3) / 1.8;

        let amplitude = baseAmplitude;

        // Add random variation for speaking state
        if (state === 'speaking') {
          amplitude += Math.random() * 0.2;
        }

        const barHeight = Math.abs(combinedWave) * amplitude * height;
        const cappedHeight = Math.max(4, Math.min(barHeight, height));

        // Create gradient
        const gradient = ctx.createLinearGradient(
          x,
          centerY - cappedHeight / 2,
          x,
          centerY + cappedHeight / 2
        );

        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)');
        gradient.addColorStop(0.5, 'rgba(139, 92, 246, 1)');
        gradient.addColorStop(1, 'rgba(6, 182, 212, 0.8)');

        ctx.fillStyle = gradient;

        // Add glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#8B5CF6';

        // Draw rounded bar
        const radius = barWidth / 2;
        ctx.beginPath();
        ctx.roundRect(
          x,
          centerY - cappedHeight / 2,
          barWidth - gap,
          cappedHeight,
          radius
        );
        ctx.fill();
      }

      // Update phase based on state
      if (state === 'speaking') {
        phase += 0.15;
      } else if (state === 'listening') {
        phase += 0.08;
      } else {
        phase += 0.04;
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [bars, isActive, state]);

  return <canvas ref={canvasRef} className={className} style={{ width: '100%', height: '100%' }} />;
}
