import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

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
  const prefersReducedMotion = usePrefersReducedMotion();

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
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const width = canvas.getBoundingClientRect().width;
    const height = canvas.getBoundingClientRect().height;
    const barWidth = Math.max(3, width / bars);
    const gap = 2;
    const centerY = height / 2;

    let animationId: number;
    let phase = 0;
    let shimmerPhase = 0;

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
      const shimmerX = ((Math.sin(shimmerPhase) + 1) / 2) * width;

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
        if (state === 'speaking' && isActive) {
          amplitude += Math.random() * 0.2;
        }

        const stateMultiplier = isActive ? 1 : 0.2;
        const barHeight = Math.abs(combinedWave) * amplitude * height * stateMultiplier;
        const cappedHeight = Math.max(4, Math.min(barHeight, height));

        // Create gradient
        const gradient = ctx.createLinearGradient(
          x,
          centerY - cappedHeight / 2,
          x,
          centerY + cappedHeight / 2
        );

        const distanceToShimmer = Math.abs(x - shimmerX);
        const shimmerBoost = Math.max(0.12, 1 - distanceToShimmer / (width * 0.45));
        gradient.addColorStop(0, `rgba(37, 99, 235, ${0.55 * shimmerBoost})`);
        gradient.addColorStop(0.5, `rgba(0, 98, 255, ${0.9 * shimmerBoost})`);
        gradient.addColorStop(1, `rgba(14, 165, 233, ${0.6 * shimmerBoost})`);

        ctx.fillStyle = gradient;

        // Add glow effect
        ctx.shadowBlur = isActive ? 9 : 2;
        ctx.shadowColor = '#2563EB';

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
      if (state === 'speaking' && isActive) {
        phase += prefersReducedMotion ? 0.08 : 0.15;
      } else if (state === 'listening' && isActive) {
        phase += prefersReducedMotion ? 0.05 : 0.08;
      } else {
        phase += prefersReducedMotion ? 0.015 : 0.03;
      }
      shimmerPhase += prefersReducedMotion ? 0.015 : 0.04;

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [bars, isActive, state, prefersReducedMotion]);

  return <canvas ref={canvasRef} className={className} style={{ width: '100%', height: '100%' }} />;
}
