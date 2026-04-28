import { TypewriterText } from './TypewriterText';

export function NewHeroSection() {
  const domains = [
    'in Healthcare',
    'in E-commerce',
    'in Education',
    'in Real Estate',
    'in Finance',
    'in Hospitality',
    'in Insurance',
    'in Customer Support',
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 md:px-6 pt-24 md:pt-20 pb-16 md:pb-20 scroll-mt-28" aria-labelledby="hero-heading">
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-8 md:space-y-12">
        {/* Tagline - Centered with more space */}
        <div className="flex justify-center pt-10 md:pt-14">
          <div className="px-6 py-3 rounded-full bg-white/85 dark:bg-white/5 border border-blue-100 dark:border-white/10 backdrop-blur-sm">
            <p className="text-sm md:text-base text-slate-700 dark:text-gray-300 font-medium flex items-center gap-2">
              Talk like a human — think like AI — act like Rabbitt
            </p>
          </div>
        </div>

        {/* Main Headline with Typewriter Effect */}
        <div className="space-y-4 md:space-y-5">
          <h1 id="hero-heading" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r light:from-[#050e21] light:via-[#1d4ed8] light:to-[#3b82f6] from-[#0f172a] via-[#0062ff] to-[#0ea5e9] dark:from-white dark:via-blue-300 dark:to-cyan-200 bg-clip-text text-transparent leading-[1.06] font-bold px-4 text-balance">
            Transform Conversations
          </h1>
          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold px-4 min-h-[1.2em] flex items-baseline justify-center" aria-hidden="true">
            <span className="inline-block min-w-[18ch] text-center align-baseline">
              <TypewriterText
                texts={domains}
                className="bg-gradient-to-r light:from-[#050e21] light:via-[#1d4ed8] light:to-[#3b82f6] from-[#0062ff] via-blue-500 to-cyan-500 dark:from-blue-400 dark:via-blue-300 dark:to-cyan-300 bg-clip-text text-transparent"
                typingSpeed={120}
                deletingSpeed={60}
                pauseDuration={2500}
              />
            </span>
          </div>
          <p className="sr-only">Transform conversations in healthcare, e-commerce, education, real estate, finance, hospitality, insurance, and customer support.</p>
        </div>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto px-4 leading-relaxed text-pretty">
          AI voice agents that understand, respond, and take action—delivering human-like conversations at scale, 24/7.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 px-4">
          <a
            href="#industry-selector"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 md:px-10 py-3.5 md:py-4 rounded-xl text-white font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-all duration-300 text-sm md:text-base text-center bg-[#050e21] border border-[#050e21] shadow-[0_14px_28px_rgba(5,14,33,0.28)] hover:bg-[#0a1a3a] hover:border-[#0a1a3a] dark:bg-[#0062ff] dark:border-[#0062ff] dark:shadow-[0_14px_28px_rgba(0,98,255,0.32)] dark:hover:bg-[#0056e0] dark:hover:border-[#0056e0]"
          >
            Try Live Demo
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 md:px-10 py-3.5 md:py-4 rounded-xl text-white font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-all duration-300 text-sm md:text-base text-center bg-[#050e21] border border-[#050e21] shadow-[0_14px_28px_rgba(5,14,33,0.28)] hover:bg-[#0a1a3a] hover:border-[#0a1a3a] dark:bg-[#0062ff] dark:border-[#0062ff] dark:shadow-[0_14px_28px_rgba(0,98,255,0.32)] dark:hover:bg-[#0056e0] dark:hover:border-[#0056e0]"
          >
            Get Started
          </a>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 pt-6 md:pt-8 text-xs md:text-sm text-slate-600 dark:text-gray-400 px-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#050e21]" />
            <span>No credit card required</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#050e21]" />
            <span>Setup in 5 minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#050e21]" />
            <span>14-day trial</span>
          </div>
        </div>

      </div>
    </section>
  );
}
