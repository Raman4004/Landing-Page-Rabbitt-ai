import * as React from 'react';
import { motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './ui/utils';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import anaImage from '/images/Ana.webp';
import automationManImage from '/images/automationman.webp';
import dashboardImage from '/images/dashboard.webp';
import aiVoiceImage from '/images/aivoice.webp';
import multilingualImage from '/images/multilang.webp';
import refImage from '/images/REF.webp';
import apiImage from '/images/api.webp';

interface MVPFeature {
  id: number;
  title: string;
  subtitle: string;
  statement: string;
  points: string[];
  imageSrc: string;
  imageAlt: string;
}

const AUTO_SLIDE_DURATION_MS = 7000;
const TIMER_TICK_MS = 60;
const SPRING_TRANSITION = { type: 'spring', stiffness: 120, damping: 20 } as const;

const MVP_FEATURES: MVPFeature[] = [
  {
    id: 1,
    title: 'AI Voice Agents (Core)',
    subtitle: 'Human-like AI calls that talk, listen, and respond instantly.',
    statement: 'Power every customer conversation with real-time AI agents that feel naturally human.',
    points: [
      'Natural conversations with <500ms latency',
      'Handles interruptions with real-time replies',
      'Works like real human agents',
    ],
    imageSrc: aiVoiceImage,
    imageAlt: 'AI voice calling interface in action',
  },
  {
    id: 2,
    title: 'Bulk Calling at Scale',
    subtitle: 'Run thousands of AI calls simultaneously without hiring teams.',
    statement: 'Launch high-volume campaigns with instant scale for sales, support, and reminders.',
    points: [
      'Parallel call campaigns',
      'Sales, support, and reminder workflows',
      'Scale instantly without expanding teams',
    ],
    imageSrc: refImage,
    imageAlt: 'Bulk calling scale dashboard',
  },
  {
    id: 3,
    title: 'Multilingual Conversations',
    subtitle: 'Speak with customers in their native language automatically.',
    statement: 'Deliver local-language conversations that increase trust and completion rates.',
    points: [
      '10–50+ languages supported',
      'Accent and regional adaptation',
      'India-focused multilingual edge',
    ],
    imageSrc: multilingualImage,
    imageAlt: 'Multilingual AI assistant conversation dashboard',
  },
  {
    id: 4,
    title: 'Workflow & API Automation',
    subtitle: 'Connect AI calls directly with your CRM, tools, and backend.',
    statement: 'Trigger actions mid-call so operations flow automatically from conversation to execution.',
    points: [
      'Real-time API triggers during calls',
      'Zapier, CRM, and database integration',
      'End-to-end automation pipeline',
    ],
    imageSrc: apiImage,
    imageAlt: 'API integrations and workflow automation',
  },
  {
    id: 5,
    title: 'Human Handoff (Fallback)',
    subtitle: 'Seamlessly transfer complex calls to human agents.',
    statement: 'Keep trust high with instant AI-to-human escalation and full context carryover.',
    points: [
      'AI to human switch instantly',
      'Maintains full conversation context',
      'Improves reliability for edge cases',
    ],
    imageSrc: automationManImage,
    imageAlt: 'Human handoff control panel for live conversations',
  },
  {
    id: 6,
    title: 'Analytics & Optimization',
    subtitle: 'Track performance, calls, and conversion insights in real-time.',
    statement: 'Use live analytics to optimize scripts, improve CSAT, and drive conversion.',
    points: [
      'Call transcripts and analytics',
      'Measure CSAT and conversion outcomes',
      'Optimize campaigns from actionable insights',
    ],
    imageSrc: anaImage,
    imageAlt: 'Analytics view showing AI call performance and optimization',
  },
  {
    id: 7,
    title: 'Intelligent Call Routing & Management',
    subtitle: 'Smart agent assignment and real-time call distribution.',
    statement: 'Intelligently route calls to the right agents or AI models based on complexity and customer needs.',
    points: [
      'Smart queue management and prioritization',
      'Real-time agent availability tracking',
      'Dynamic load balancing across campaigns',
    ],
    imageSrc: dashboardImage,
    imageAlt: 'Call routing and management dashboard',
  },
];

function clampIndex(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function AIFeatureSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [currentPosition, setCurrentPosition] = React.useState(MVP_FEATURES.length);
  const [elapsedMs, setElapsedMs] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isAnimating, setIsAnimating] = React.useState(false);
  const [isSnappingLoop, setIsSnappingLoop] = React.useState(false);
  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);
  const [autoDirection, setAutoDirection] = React.useState<1 | -1>(1);
  const [viewportWidth, setViewportWidth] = React.useState(0);

  React.useEffect(() => {
    const node = viewportRef.current;
    if (!node) {
      return;
    }

    const updateSize = () => setViewportWidth(node.clientWidth);
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const safeWidth = viewportWidth || 1200;
  const cardWidthRatio = safeWidth < 768 ? 0.92 : 0.86;
  const gapPx = safeWidth < 1024 ? 16 : 24;
  const cardWidth = safeWidth * cardWidthRatio;
  const step = cardWidth + gapPx;
  const featureCount = MVP_FEATURES.length;
  const loopedFeatures = React.useMemo(
    () => [...MVP_FEATURES, ...MVP_FEATURES, ...MVP_FEATURES],
    []
  );
  const loopLength = loopedFeatures.length;

  const getXForIndex = React.useCallback(
    (index: number) => safeWidth / 2 - (index * step + cardWidth / 2),
    [cardWidth, safeWidth, step]
  );

  const activeIndex = ((currentPosition % featureCount) + featureCount) % featureCount;
  const targetX = getXForIndex(currentPosition);
  const dragRight = getXForIndex(0);
  const dragLeft = getXForIndex(loopLength - 1);

  const getNearestTrackPosition = React.useCallback(
    (featureIndex: number) => {
      const candidates = [featureIndex, featureIndex + featureCount, featureIndex + featureCount * 2];
      return candidates.reduce((closest, candidate) => {
        const candidateDistance = Math.abs(candidate - currentPosition);
        const closestDistance = Math.abs(closest - currentPosition);
        return candidateDistance < closestDistance ? candidate : closest;
      }, candidates[0]);
    },
    [currentPosition, featureCount]
  );

  const getCircularDirection = React.useCallback(
    (fromIndex: number, toIndex: number) => {
      const forwardDistance = (toIndex - fromIndex + featureCount) % featureCount;
      if (forwardDistance === 0) {
        return 1;
      }

      return forwardDistance <= featureCount / 2 ? 1 : -1;
    },
    [featureCount]
  );

  const moveBy = React.useCallback(
    (delta: number) => {
      if (isDragging) {
        return;
      }

      if (!prefersReducedMotion) {
        setIsAnimating(true);
      }

      setCurrentPosition((prev) => prev + delta);
      setElapsedMs(0);
    },
    [isDragging, prefersReducedMotion]
  );

  const jumpToFeature = React.useCallback(
    (featureIndex: number) => {
      setAutoDirection(getCircularDirection(activeIndex, featureIndex));
      if (!prefersReducedMotion) {
        setIsAnimating(true);
      }
      setCurrentPosition(getNearestTrackPosition(featureIndex));
      setElapsedMs(0);
    },
    [activeIndex, getCircularDirection, getNearestTrackPosition, prefersReducedMotion]
  );

  const goToPrevious = React.useCallback(() => {
    setAutoDirection(-1);
    moveBy(-1);
  }, [moveBy]);

  const goToNext = React.useCallback(() => {
    setAutoDirection(1);
    moveBy(1);
  }, [moveBy]);

  const handleDragEnd = React.useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      setIsDragging(false);

      const flickVelocity = 500;
      if (info.velocity.x <= -flickVelocity) {
        setAutoDirection(1);
        moveBy(1);
        return;
      }

      if (info.velocity.x >= flickVelocity) {
        setAutoDirection(-1);
        moveBy(-1);
        return;
      }

      const projectedX = targetX + info.offset.x;
      const rawIndex = (safeWidth / 2 - projectedX - cardWidth / 2) / step;
      const nearest = clampIndex(Math.round(rawIndex), 0, loopLength - 1);
      setAutoDirection(nearest >= currentPosition ? 1 : -1);
      setIsAnimating(true);
      setCurrentPosition(nearest);
      setElapsedMs(0);
    },
    [cardWidth, currentPosition, loopLength, moveBy, safeWidth, step, targetX]
  );

  React.useEffect(() => {
    if (prefersReducedMotion || isDragging || isAnimating) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setElapsedMs((prev) => {
        const next = prev + TIMER_TICK_MS;
        if (next < AUTO_SLIDE_DURATION_MS) {
          return next;
        }

        setCurrentPosition((prevPosition) => prevPosition + autoDirection);

        return 0;
      });
    }, TIMER_TICK_MS);

    return () => window.clearInterval(intervalId);
  }, [autoDirection, featureCount, isAnimating, isDragging, prefersReducedMotion]);

  React.useEffect(() => {
    if (!isSnappingLoop) {
      return;
    }

    const timerId = window.setTimeout(() => setIsSnappingLoop(false), 0);
    return () => window.clearTimeout(timerId);
  }, [isSnappingLoop]);

  const progressPercent = prefersReducedMotion ? 100 : (elapsedMs / AUTO_SLIDE_DURATION_MS) * 100;
  const trackTransition = prefersReducedMotion || isSnappingLoop ? { duration: 0 } : SPRING_TRANSITION;

  const featureMood = {
    1: {
      label: 'Conversation depth',
      accent: 'from-cyan-500 via-blue-500 to-indigo-500',
      metrics: ['<500ms', 'Interruptions', 'Human-like'],
    },
    2: {
      label: 'Campaign reach',
      accent: 'from-emerald-500 via-teal-500 to-cyan-500',
      metrics: ['Scale', 'Parallel', 'Teams offloaded'],
    },
    3: {
      label: 'Language coverage',
      accent: 'from-violet-500 via-fuchsia-500 to-blue-500',
      metrics: ['10+ langs', 'Accent aware', 'India ready'],
    },
    4: {
      label: 'Automation trace',
      accent: 'from-sky-500 via-blue-500 to-indigo-600',
      metrics: ['API calls', 'Triggers', 'Live sync'],
    },
    5: {
      label: 'Escalation flow',
      accent: 'from-amber-500 via-orange-500 to-rose-500',
      metrics: ['Fallback', 'Context kept', 'Zero dropoff'],
    },
    6: {
      label: 'Performance lens',
      accent: 'from-lime-500 via-emerald-500 to-cyan-500',
      metrics: ['CSAT', 'Conversion', 'Actionable'],
    },
    7: {
      label: 'Routing control',
      accent: 'from-indigo-500 via-blue-500 to-cyan-500',
      metrics: ['Queues', 'Assignment', 'Load balance'],
    },
  } as const;

  return (
    <section id="features" className="py-24 px-6 scroll-mt-28" aria-label="MVP features carousel">
      <div className="max-w-[1500px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-end gap-3 mb-6"
        >
          <button
            type="button"
            onClick={goToPrevious}
            className="w-12 h-12 rounded-full bg-background/85 backdrop-blur-md border border-border shadow-lg flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            aria-label="Previous MVP feature"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="w-12 h-12 rounded-full bg-background/85 backdrop-blur-md border border-border shadow-lg flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
            aria-label="Next MVP feature"
          >
            <ChevronRight className="w-6 h-6 text-foreground" aria-hidden="true" />
          </button>
        </motion.div>

        <div ref={viewportRef} className="relative overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={{ left: dragLeft, right: dragRight }}
            dragElastic={0.08}
            dragMomentum
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            animate={{ x: targetX }}
            transition={trackTransition}
            onAnimationStart={() => setIsAnimating(true)}
            onAnimationComplete={() => {
              const lowerBoundary = featureCount;
              const upperBoundary = featureCount * 2;

              if (currentPosition < lowerBoundary) {
                setIsSnappingLoop(true);
                setCurrentPosition(currentPosition + featureCount);
                setIsAnimating(false);
                return;
              }

              if (currentPosition >= upperBoundary) {
                setIsSnappingLoop(true);
                setCurrentPosition(currentPosition - featureCount);
                setIsAnimating(false);
                return;
              }

              setIsAnimating(false);
            }}
            className="flex will-change-transform [transform:translate3d(0,0,0)]"
            style={{ gap: `${gapPx}px` }}
          >
            {loopedFeatures.map((feature, trackIndex) => {
              const isActive = trackIndex === currentPosition;
              return (
                <motion.article
                  key={`${feature.id}-${trackIndex}`}
                  className="relative flex-shrink-0 overflow-hidden rounded-[2rem] min-h-[560px] md:min-h-[620px] border border-blue-200/70 dark:border-blue-500/25 bg-[linear-gradient(145deg,#f8fbff_0%,#eef5ff_40%,#e8f0ff_100%)] dark:bg-[linear-gradient(145deg,#020817_0%,#07142f_55%,#081838_100%)] shadow-[0_24px_70px_rgba(2,6,23,0.13)] dark:shadow-[0_30px_90px_rgba(2,6,23,0.55)] will-change-transform [transform:translate3d(0,0,0)]"
                  style={{ width: `${cardWidth}px` }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                        scale: isActive ? 1 : 0.92,
                        opacity: isActive ? 1 : 0.6,
                        filter: isActive ? 'blur(0px)' : 'blur(1.8px)',
                      }
                  }
                  transition={prefersReducedMotion ? { duration: 0 } : SPRING_TRANSITION}
                  onMouseEnter={() => setHoveredCard(trackIndex)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_14%,rgba(59,130,246,0.13),transparent_42%),radial-gradient(circle_at_84%_85%,rgba(14,165,233,0.12),transparent_46%)]" />

                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 h-full">
                    <div className="p-8 md:p-12 lg:p-14 flex flex-col justify-center">
                      <h3 className="text-3xl md:text-5xl font-bold text-[#050e21] dark:text-white leading-tight">
                        {feature.title}
                      </h3>
                      <p className="mt-4 text-lg md:text-xl text-[#1f3153] dark:text-slate-300">
                        {feature.subtitle}
                      </p>
                      <p className="mt-5 text-base md:text-lg text-[#324869] dark:text-slate-400">
                        {feature.statement}
                      </p>

                      <ul className="mt-7 space-y-3">
                        {feature.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-[#23375a] dark:text-slate-300">
                            <span className="mt-2 h-2 w-2 rounded-full bg-[#1f67d8]" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-6 md:p-8 lg:p-10">
                      <div className="group relative h-full min-h-[320px] overflow-hidden rounded-[1.6rem] border border-slate-200/80 dark:border-white/20 bg-white/70 dark:bg-slate-900/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2),0_20px_50px_rgba(2,6,23,0.2)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_24px_60px_rgba(2,6,23,0.45)]">
                        <div className="w-full h-full p-2 md:p-3 lg:p-4 flex flex-col gap-3">
                          <div className="rounded-[1.2rem] overflow-hidden bg-gradient-to-b from-white/80 to-white/55 dark:from-slate-900/45 dark:to-slate-900/25 ring-1 ring-slate-200/70 dark:ring-white/10">
                            <div className="aspect-[4/3] md:aspect-[16/11] w-full">
                              <motion.img
                                key={`${feature.id}-${trackIndex}`}
                                src={feature.imageSrc}
                                alt={feature.imageAlt}
                                width={1448}
                                height={1086}
                                loading={isActive ? 'eager' : 'lazy'}
                                decoding="async"
                                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out"
                                initial={prefersReducedMotion ? undefined : { scale: 1.04 }}
                                animate={
                                  prefersReducedMotion
                                    ? undefined
                                    : isActive
                                      ? hoveredCard === trackIndex
                                        ? { scale: 1.16 }
                                        : { scale: [1.03, 1.12] }
                                      : { scale: 1.02 }
                                }
                                transition={
                                  prefersReducedMotion
                                    ? undefined
                                    : isActive && hoveredCard !== trackIndex
                                      ? { duration: AUTO_SLIDE_DURATION_MS / 1000, ease: 'linear' }
                                      : { duration: 0.45, ease: 'easeOut' }
                                }
                              />
                            </div>
                          </div>

                          <div className="flex-1 rounded-[1.2rem] border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-slate-950/30 backdrop-blur-md px-4 py-3 md:px-5 md:py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] flex flex-col justify-between">
                            <div className="flex items-center justify-between gap-3">
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                                  {featureMood[feature.id as keyof typeof featureMood].label}
                                </p>
                                <p className="mt-1 text-sm md:text-base font-medium text-slate-800 dark:text-slate-200">
                                  Live framing tuned for {feature.title}
                                </p>
                              </div>
                            </div>

                            <div className="mt-4 grid grid-cols-3 gap-2">
                              {featureMood[feature.id as keyof typeof featureMood].metrics.map((metric) => (
                                <div
                                  key={metric}
                                  className="rounded-[0.95rem] border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/5 px-2.5 py-2 text-center"
                                >
                                  <div className="text-[10px] md:text-xs font-semibold text-slate-700 dark:text-slate-200">
                                    {metric}
                                  </div>
                                </div>
                              ))}
                            </div>

                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div className="mt-5">
          <div className="flex items-center gap-2">
            {MVP_FEATURES.map((feature, idx) => (
              <button
                key={feature.id}
                type="button"
                onClick={() => {
                  jumpToFeature(idx);
                }}
                aria-label={`Go to ${feature.title}`}
                className={cn(
                  'flex-1 h-1.5 rounded-full overflow-hidden transition-colors duration-300 bg-blue-100 dark:bg-slate-800',
                  idx !== activeIndex && 'hover:bg-blue-200 dark:hover:bg-slate-700'
                )}
              >
                {idx === activeIndex ? (
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#021237] via-[#0a3a83] to-[#1f67d8]"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: TIMER_TICK_MS / 1000, ease: 'linear' }}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
