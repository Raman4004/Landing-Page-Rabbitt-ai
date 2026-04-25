import { motion } from 'motion/react';
import { useTheme } from '../contexts/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useState } from 'react';

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = 'px-5 py-2 rounded-lg text-sm font-medium text-gray-200 light:text-gray-700 hover:bg-white/10 light:hover:bg-gray-100 transition-all duration-200';
  const mobileNavLinkClass = 'w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-gray-200 light:text-gray-700 hover:bg-white/10 light:hover:bg-gray-100 transition-all duration-200';

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between rounded-2xl md:rounded-full border border-white/15 light:border-white/80 bg-[#0a0416]/45 light:bg-white/55 backdrop-blur-xl shadow-[0_8px_30px_rgba(2,6,23,0.2)] light:shadow-[0_10px_35px_rgba(168,85,247,0.12)] px-4 md:px-6 py-3">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link to="/" className="text-xl md:text-2xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 light:from-blue-600 light:to-purple-600 bg-clip-text text-transparent">
              Rabbitt AI
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:flex items-center gap-1"
        >
          <a href="#features" className={navLinkClass}>
            Features
          </a>
          <a href="#industry-selector" className={navLinkClass}>
            Demo
          </a>
          <Link to="/blog">
            <span className={navLinkClass}>
              Blog
            </span>
          </Link>
          <a href="#contact" className={navLinkClass}>
            Contact
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 md:gap-4"
        >
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-lg bg-white/10 light:bg-white/80 border border-white/20 light:border-indigo-100 flex items-center justify-center hover:bg-white/20 light:hover:bg-white transition-all duration-200"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-gray-200" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </button>
          <button className="hidden sm:block text-sm text-gray-200 light:text-gray-700 hover:text-white light:hover:text-gray-900 transition-all duration-200 px-4 py-2 font-medium">
            Sign In
          </button>
          <button className="hidden min-[430px]:block text-xs sm:text-sm px-4 sm:px-6 md:px-8 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all duration-200 shadow-lg shadow-blue-900/20">
            Get Started
          </button>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-lg bg-white/10 light:bg-white/80 border border-white/20 light:border-indigo-100 flex items-center justify-center hover:bg-white/20 light:hover:bg-white transition-all duration-200"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-gray-200 light:text-gray-700" />
            ) : (
              <Menu className="w-5 h-5 text-gray-200 light:text-gray-700" />
            )}
          </button>
        </motion.div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden mt-3 max-w-7xl mx-auto rounded-2xl border border-white/15 light:border-white/80 bg-[#0a0416]/70 light:bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(2,6,23,0.2)] light:shadow-[0_10px_35px_rgba(2,6,23,0.12)] p-3"
        >
          <div className="flex flex-col">
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Features</a>
            <a href="#industry-selector" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Demo</a>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Blog</Link>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className={mobileNavLinkClass}>Contact</a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}