import { Twitter, Linkedin, Github, Mail } from 'lucide-react';
import { Link } from 'react-router';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const footerLinkClass = 'hover:text-[#0062ff] hover:translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-sm transition-[color,transform] duration-300 inline-block';

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 py-12 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-3 md:mb-4">
              <BrandLogo size="sm" />
            </div>
            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed">
              The future of customer conversations, powered by AI.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-slate-900 dark:text-white mb-3 md:mb-4 text-sm md:text-base font-semibold">Product</h4>
            <ul className="space-y-2 text-xs md:text-sm text-slate-600 dark:text-gray-400">
              <li><Link to="/#features" className={footerLinkClass}>Features</Link></li>
              <li><Link to="/#industry-selector" className={footerLinkClass}>Use Cases</Link></li>
              <li><Link to="/#contact" className={footerLinkClass}>Integrations</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-slate-900 dark:text-white mb-3 md:mb-4 text-sm md:text-base font-semibold">Company</h4>
            <ul className="space-y-2 text-xs md:text-sm text-slate-600 dark:text-gray-400">
              <li><Link to="/#contact" className={footerLinkClass}>About Rabbitt AI</Link></li>
              <li><a href="mailto:hello@rabbittai.com?subject=Careers%20at%20Rabbitt%20AI" className={footerLinkClass}>Careers at Rabbitt AI</a></li>
              <li><Link to="/blog" className={footerLinkClass}>Read the Rabbitt AI blog</Link></li>
              <li><Link to="/#contact" className={footerLinkClass}>Contact Rabbitt AI</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-slate-900 dark:text-white mb-3 md:mb-4 text-sm md:text-base font-semibold">Resources</h4>
            <ul className="space-y-2 text-xs md:text-sm text-slate-600 dark:text-gray-400">
              <li><Link to="/#contact" className={footerLinkClass}>Product documentation</Link></li>
              <li><Link to="/#contact" className={footerLinkClass}>API reference</Link></li>
              <li><Link to="/#contact" className={footerLinkClass}>Help center</Link></li>
              <li><Link to="/#contact" className={footerLinkClass}>Status updates</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 dark:text-gray-400 text-xs md:text-sm text-center md:text-left">
            © 2026 Rabbitt AI. All rights reserved.
          </p>

          <div className="flex gap-4 md:gap-6">
            <a href="mailto:hello@rabbittai.com" aria-label="Email Rabbitt AI" className="text-slate-600 dark:text-gray-400 hover:text-[#0062ff] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-sm transition-[color,transform] duration-300 cursor-pointer">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
            <Link to="/#contact" aria-label="LinkedIn profile for Rabbitt AI" className="text-slate-600 dark:text-gray-400 hover:text-[#0062ff] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-sm transition-[color,transform] duration-300 cursor-pointer">
              <Linkedin className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link to="/#contact" aria-label="GitHub profile for Rabbitt AI" className="text-slate-600 dark:text-gray-400 hover:text-[#0062ff] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-sm transition-[color,transform] duration-300 cursor-pointer">
              <Github className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link to="/#contact" aria-label="Twitter profile for Rabbitt AI" className="text-slate-600 dark:text-gray-400 hover:text-[#0062ff] hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-sm transition-[color,transform] duration-300 cursor-pointer">
              <Twitter className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
