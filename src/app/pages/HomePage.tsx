import { Navigation } from '../components/Navigation';
import { NewHeroSection } from '../components/NewHeroSection';
import { PremiumBackground } from '../components/PremiumBackground';
import { useEffect, useMemo, useState, lazy, Suspense } from 'react';
import { useIsMobile } from '../components/ui/use-mobile';
import type { IndustryType } from '../components/IndustrySelector';
import { useTheme } from '../contexts/ThemeContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { usePageMeta } from '../hooks/usePageMeta';
import { motion } from 'motion/react';
import { useLocation } from 'react-router';

const AIFeatureSection = lazy(() =>
  import('../components/AIFeatureSection').then((mod) => ({ default: mod.AIFeatureSection }))
);
const TrustedMetricsSection = lazy(() =>
  import('../components/TrustedMetricsSection').then((mod) => ({ default: mod.TrustedMetricsSection }))
);
const IndustrySelector = lazy(() =>
  import('../components/IndustrySelector').then((mod) => ({ default: mod.IndustrySelector }))
);
const LiveDemoSection = lazy(() =>
  import('../components/LiveDemoSection').then((mod) => ({ default: mod.LiveDemoSection }))
);
const ContactSection = lazy(() =>
  import('../components/ContactSection').then((mod) => ({ default: mod.ContactSection }))
);
const Footer = lazy(() =>
  import('../components/Footer').then((mod) => ({ default: mod.Footer }))
);
const ConstellationBackground = lazy(() =>
  import('../components/ConstellationBackground').then((mod) => ({ default: mod.ConstellationBackground }))
);
const WhiteParticles = lazy(() =>
  import('../components/WhiteParticles').then((mod) => ({ default: mod.WhiteParticles }))
);
const ShootingStars = lazy(() =>
  import('../components/ShootingStars').then((mod) => ({ default: mod.ShootingStars }))
);
const ScrollProgress = lazy(() =>
  import('../components/ScrollProgress').then((mod) => ({ default: mod.ScrollProgress }))
);

export function HomePage() {
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryType | null>(null);
  const [showEnhancedEffects, setShowEnhancedEffects] = useState(false);
  const isMobile = useIsMobile();
  const { theme } = useTheme();
  const location = useLocation();
  const prefersReducedMotion = usePrefersReducedMotion();

  const homeStructuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Rabbitt AI',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description:
        'Enterprise AI voice agents for customer support, healthcare, education, and e-commerce conversations.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    }),
    []
  );

  usePageMeta({
    title: 'Rabbitt AI | Transform Enterprise Voice Conversations',
    description:
      'Deploy AI voice agents that understand, respond, and take action across support, healthcare, education, and commerce.',
    path: '/',
    type: 'website',
    structuredData: homeStructuredData,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const hash = location.hash.replace('#', '').trim();
    if (!hash) {
      return;
    }

    let attempts = 0;
    const maxAttempts = 24;
    const tryScroll = () => {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }

      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(tryScroll, 80);
      }
    };

    requestAnimationFrame(tryScroll);
  }, [location.hash, prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    if (isMobile || prefersReducedMotion) {
      setShowEnhancedEffects(false);
      return;
    }

    let timeoutId: number | undefined;
    let idleCallbackId: number | undefined;
    const enableEffects = () => setShowEnhancedEffects(true);

    if ('requestIdleCallback' in window) {
      const windowWithIdleCallback = window as Window & {
        requestIdleCallback: (cb: () => void, options?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      idleCallbackId = windowWithIdleCallback.requestIdleCallback(enableEffects, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(enableEffects, 800);
    }

    return () => {
      if (typeof idleCallbackId === 'number' && 'cancelIdleCallback' in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleCallbackId);
      }

      if (typeof timeoutId === 'number') {
        clearTimeout(timeoutId);
      }
    };
  }, [isMobile, prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const preloadSections = () => {
      void import('../components/AIFeatureSection');
      void import('../components/TrustedMetricsSection');
      void import('../components/IndustrySelector');
      void import('../components/ContactSection');
    };

    let timeoutId: number | undefined;
    let idleCallbackId: number | undefined;
    if ('requestIdleCallback' in window) {
      const windowWithIdleCallback = window as Window & {
        requestIdleCallback: (cb: () => void, options?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      idleCallbackId = windowWithIdleCallback.requestIdleCallback(preloadSections, { timeout: 1600 });
    } else {
      timeoutId = window.setTimeout(preloadSections, 1200);
    }

    return () => {
      if (typeof idleCallbackId === 'number' && 'cancelIdleCallback' in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleCallbackId);
      }
      if (typeof timeoutId === 'number') {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  const handleSelectIndustry = (industry: IndustryType) => {
    setSelectedIndustry(industry);
  };

  const handleCloseDemo = () => {
    setSelectedIndustry(null);

    if (typeof document === 'undefined') {
      return;
    }

    const element = document.getElementById('industry-selector');
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-[#0a0416] dark:text-white overflow-x-hidden transition-colors duration-500 relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-slate-900 focus:shadow-lg focus:outline focus:outline-2 focus:outline-[#0062ff]"
      >
        Skip to main content
      </a>

      {/* Premium Backgrounds */}
      <PremiumBackground />
      {showEnhancedEffects && (
        <Suspense fallback={null}>
          <ConstellationBackground />
          <ShootingStars />
          {theme === 'dark' && <WhiteParticles />}
        </Suspense>
      )}

      {/* Light-mode atmosphere overlays */}
      <div className="absolute inset-0 pointer-events-none z-[4] dark:hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_12%,rgba(0,98,255,0.08)_0%,transparent_42%),radial-gradient(circle_at_82%_16%,rgba(59,130,246,0.06)_0%,transparent_48%),radial-gradient(circle_at_48%_76%,rgba(0,98,255,0.03)_0%,transparent_55%)]" />
        <motion.div
          className="absolute -top-24 left-[8%] h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.09)_0%,rgba(59,130,246,0)_72%)]"
          animate={prefersReducedMotion ? undefined : { x: [0, 26, 0], y: [0, 18, 0], scale: [1, 1.04, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-[8%] right-[6%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.08)_0%,rgba(14,165,233,0)_72%)]"
          animate={prefersReducedMotion ? undefined : { x: [0, -20, 0], y: [0, -22, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          className="absolute inset-0 opacity-58"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.28) 1px, transparent 1px)',
            backgroundSize: '19px 19px',
          }}
        />
        <div
          className="absolute inset-0 opacity-26"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(226,232,240,0.44) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.44) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
          }}
        />
        <div
          className="absolute inset-0 opacity-24"
          style={{
            backgroundImage:
              'radial-gradient(circle at 2px 2px, rgba(0,98,255,0.14) 0.8px, transparent 0.8px), radial-gradient(circle at 8px 8px, rgba(14,165,233,0.1) 0.8px, transparent 0.8px)',
            backgroundSize: '24px 24px, 34px 34px',
            backgroundPosition: '0 0, 8px 8px',
          }}
        />
        <div
          className="absolute inset-0 opacity-14"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(148,163,184,0.1) 0, rgba(148,163,184,0.1) 1px, transparent 1px, transparent 16px)',
          }}
        />
      </div>

      <div className="relative z-10">
        <Suspense fallback={null}>
          <ScrollProgress />
        </Suspense>
        <Navigation />

        <main id="main-content" tabIndex={-1}>
          <NewHeroSection />
          <Suspense fallback={null}>
            <AIFeatureSection />
            <TrustedMetricsSection />
            <IndustrySelector onSelectIndustry={handleSelectIndustry} />
            {selectedIndustry && (
              <LiveDemoSection industry={selectedIndustry} onClose={handleCloseDemo} />
            )}
            <ContactSection />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}
