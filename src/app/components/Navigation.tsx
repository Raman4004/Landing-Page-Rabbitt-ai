import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { BrandLogo } from './BrandLogo';

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const navLinkClass = 'px-3 py-1.5 rounded-lg text-sm md:text-[15px] font-semibold text-slate-600 dark:text-gray-200 hover:text-[#0062ff] dark:hover:text-blue-300 hover:bg-slate-100 dark:hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-200';
  const mobileNavLinkClass = 'w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-gray-200 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-[#0062ff] dark:hover:text-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-200';

  return (
    <motion.nav
      initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-3 md:py-3.5"
      aria-label="Primary navigation"
    >
      <div className="max-w-7xl mx-auto rounded-2xl md:rounded-full border border-slate-200/80 dark:border-white/15 bg-white/85 dark:bg-[#0a0416]/45 backdrop-blur-xl shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:shadow-[0_8px_30px_rgba(2,6,23,0.2)] px-4 md:px-6 py-2.5 md:py-3">
        <div className="relative flex items-center justify-between gap-3">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.2 }}
            className="relative z-[2]"
          >
            <BrandLogo size="md" />
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.3 }}
            className="hidden md:flex items-center justify-center gap-1.5 absolute left-1/2 -translate-x-1/2 z-[1]"
          >
            <Link to="/#features" className={navLinkClass}>
              Features
            </Link>
            <Link to="/#industry-selector" className={navLinkClass}>
              Demo
            </Link>
            <Link to="/blog" className={navLinkClass}>
              Blog
            </Link>
            <Link to="/#contact" className={navLinkClass}>
              Contact
            </Link>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.2 }}
            className="flex items-center justify-end gap-1.5 md:gap-2 relative z-[2]"
          >
            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/20 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-200"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px] text-gray-200" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px] text-slate-700" aria-hidden="true" />
              )}
            </button>
            <Link to="/#contact" className="hidden sm:block text-sm md:text-[15px] text-slate-700 dark:text-gray-200 hover:text-[#0062ff] dark:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-200 px-2.5 py-1.5 font-medium rounded-md">
              Sign In
            </Link>
            <Link to="/#contact" className="hidden min-[430px]:block text-sm md:text-[15px] px-3.5 sm:px-5 md:px-6 py-2 md:py-2.5 rounded-lg bg-[#0062ff] text-white font-semibold hover:bg-[#0056e0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-200 shadow-lg shadow-blue-700/20">
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/20 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-200"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px] text-slate-700 dark:text-gray-200" aria-hidden="true" />
              ) : (
                <Menu className="w-[18px] h-[18px] text-slate-700 dark:text-gray-200" aria-hidden="true" />
              )}
            </button>
          </motion.div>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          className="md:hidden mt-2.5 max-w-7xl mx-auto rounded-2xl border border-slate-200 dark:border-white/15 bg-white/90 dark:bg-[#0a0416]/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(2,6,23,0.12)] p-2.5"
          id="mobile-navigation-menu"
        >
          <div className="flex flex-col">
            <Link to="/#features" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Features</Link>
            <Link to="/#industry-selector" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Demo</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Blog</Link>
            <Link to="/#contact" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Contact</Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
