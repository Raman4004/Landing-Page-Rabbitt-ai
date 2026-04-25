import { Twitter, Linkedin, Github, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 light:border-gray-200 py-12 md:py-16 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl md:text-2xl mb-3 md:mb-4 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent font-bold">
              Rabbitt AI
            </h3>
            <p className="text-gray-400 light:text-gray-600 text-sm leading-relaxed">
              The future of customer conversations, powered by AI.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white light:text-gray-900 mb-3 md:mb-4 text-sm md:text-base font-semibold">Product</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400 light:text-gray-600">
              <li><a href="#features" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Features</a></li>
              <li><a href="#industry-selector" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Use Cases</a></li>
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Integrations</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white light:text-gray-900 mb-3 md:mb-4 text-sm md:text-base font-semibold">Company</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400 light:text-gray-600">
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">About Rabbitt AI</a></li>
              <li><a href="mailto:hello@rabbittai.com?subject=Careers%20at%20Rabbitt%20AI" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Careers at Rabbitt AI</a></li>
              <li><a href="/blog" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Read the Rabbitt AI blog</a></li>
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Contact Rabbitt AI</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white light:text-gray-900 mb-3 md:mb-4 text-sm md:text-base font-semibold">Resources</h4>
            <ul className="space-y-2 text-xs md:text-sm text-gray-400 light:text-gray-600">
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Product documentation</a></li>
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">API reference</a></li>
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Help center</a></li>
              <li><a href="#contact" className="hover:text-purple-400 light:hover:text-blue-600 hover:translate-x-1 transition-all duration-300 inline-block">Status updates</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-white/10 light:border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 light:text-gray-600 text-xs md:text-sm text-center md:text-left">
            © 2026 Rabbitt AI. All rights reserved.
          </p>

          <div className="flex gap-4 md:gap-6">
            <a href="mailto:hello@rabbittai.com" aria-label="Email Rabbitt AI" className="text-gray-400 light:text-gray-600 hover:text-purple-400 light:hover:text-blue-600 hover:scale-110 transition-all duration-300 cursor-pointer">
              <Mail className="w-5 h-5" />
            </a>
            <a href="#contact" aria-label="LinkedIn profile for Rabbitt AI" className="text-gray-400 light:text-gray-600 hover:text-purple-400 light:hover:text-blue-600 hover:scale-110 transition-all duration-300 cursor-pointer">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#contact" aria-label="GitHub profile for Rabbitt AI" className="text-gray-400 light:text-gray-600 hover:text-purple-400 light:hover:text-blue-600 hover:scale-110 transition-all duration-300 cursor-pointer">
              <Github className="w-5 h-5" />
            </a>
            <a href="#contact" aria-label="Twitter profile for Rabbitt AI" className="text-gray-400 light:text-gray-600 hover:text-purple-400 light:hover:text-blue-600 hover:scale-110 transition-all duration-300 cursor-pointer">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
