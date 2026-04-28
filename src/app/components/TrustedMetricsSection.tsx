import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MetricItem {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
}

interface CountUpMetricProps {
  metric: MetricItem;
  delay?: number;
}

function CountUpMetric({ metric, delay = 0 }: CountUpMetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isInView) {
      return;
    }

    if (prefersReducedMotion) {
      const staticValue = metric.value.toLocaleString('en-US', {
        minimumFractionDigits: metric.decimals ?? 0,
        maximumFractionDigits: metric.decimals ?? 0,
      });
      setDisplay(`${metric.prefix ?? ''}${staticValue}${metric.suffix}`);
      return;
    }

    const duration = 1800;
    const start = performance.now() + delay;
    let frame = 0;

    const animate = (now: number) => {
      if (now < start) {
        frame = requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = metric.value * eased;
      const formatted = current.toLocaleString('en-US', {
        minimumFractionDigits: metric.decimals ?? 0,
        maximumFractionDigits: metric.decimals ?? 0,
      });
      setDisplay(`${metric.prefix ?? ''}${formatted}${metric.suffix}`);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, metric.decimals, metric.prefix, metric.suffix, metric.value, prefersReducedMotion, delay]);

  return (
    <div ref={ref}>
      <div className="text-4xl md:text-6xl font-bold tracking-tight text-white">{display}</div>
      <p className="mt-2 text-sm md:text-lg text-slate-300">{metric.label}</p>
    </div>
  );
}

const metrics: MetricItem[] = [
  { value: 99.9, decimals: 1, suffix: '%', label: 'Uptime SLA' },
  { value: 200, prefix: '<', suffix: 'ms', label: 'Response Time' },
  { value: 50, suffix: '+', label: 'Languages' },
  { value: 10, suffix: 'M+', label: 'Calls/Month' },
];

export function TrustedMetricsSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative py-16 md:py-20" aria-labelledby="trusted-metrics-heading">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
        className="relative left-1/2 -translate-x-1/2 w-screen overflow-hidden border-y border-[#0c1833] bg-[#050e21] py-14 md:py-16 shadow-[0_20px_70px_rgba(2,6,23,0.45)]"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8 }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(59,130,246,0.2),transparent_42%),radial-gradient(circle_at_82%_84%,rgba(14,165,233,0.14),transparent_45%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <h3 id="trusted-metrics-heading" className="text-3xl md:text-5xl font-semibold text-white">
              Distinguishing Factors
            </h3>
            <p className="mt-3 text-base md:text-lg text-slate-300">
              Built for reliability, speed, language reach, and scale.
            </p>
          </div>

          <div className="mt-10 md:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {metrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45, delay: prefersReducedMotion ? 0 : index * 0.08 }}
                className="text-center lg:text-left"
              >
                <CountUpMetric metric={metric} delay={index * 140} />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
