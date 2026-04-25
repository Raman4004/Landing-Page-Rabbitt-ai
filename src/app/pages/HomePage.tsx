import { Navigation } from '../components/Navigation';
import { NewHeroSection } from '../components/NewHeroSection';
import { PremiumBackground } from '../components/PremiumBackground';
import { useEffect, useState, lazy, Suspense } from 'react';
import { useIsMobile } from '../components/ui/use-mobile';
import type { IndustryType } from '../components/IndustrySelector';

const ComprehensiveFeatures = lazy(() =>
  import('../components/ComprehensiveFeatures').then((mod) => ({ default: mod.ComprehensiveFeatures }))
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

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const hash = window.location.hash.replace('#', '');
    if (!hash) return;

    const scrollToHash = () => {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // Wait one frame so all sections are in the DOM before scrolling.
    requestAnimationFrame(scrollToHash);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isMobile || reducedMotion) {
      setShowEnhancedEffects(false);
      return;
    }

    let timeoutId: number | undefined;
    const enableEffects = () => setShowEnhancedEffects(true);

    if ('requestIdleCallback' in window) {
      (window as Window & { requestIdleCallback: (cb: () => void, options?: { timeout: number }) => number }).requestIdleCallback(enableEffects, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(enableEffects, 800);
    }

    return () => {
      if (typeof timeoutId === 'number') {
        clearTimeout(timeoutId);
      }
    };
  }, [isMobile]);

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
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0416] light:bg-white text-white light:text-gray-900 overflow-x-hidden transition-colors duration-500 relative">
      {/* Premium Backgrounds */}
      <PremiumBackground />
      {showEnhancedEffects && (
        <Suspense fallback={null}>
          <ConstellationBackground />
          <WhiteParticles />
          <ShootingStars />
        </Suspense>
      )}

      {/* Light-mode atmosphere overlays */}
      <div className="hidden light:block absolute inset-0 pointer-events-none z-[4]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(37,99,235,0.12)_0%,transparent_42%),radial-gradient(circle_at_82%_18%,rgba(99,102,241,0.09)_0%,transparent_48%),radial-gradient(circle_at_50%_72%,rgba(14,165,233,0.08)_0%,transparent_54%)]" />
        <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(circle, rgba(100,116,139,0.18) 1px, transparent 1px)', backgroundSize: '18px 18px' }} />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)', backgroundSize: '100% 48px' }} />
      </div>

      <div className="relative z-10">
        <Suspense fallback={null}>
          <ScrollProgress />
        </Suspense>
        <Navigation />

        <main>
          <NewHeroSection />
          <Suspense fallback={null}>
            <ComprehensiveFeatures />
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
