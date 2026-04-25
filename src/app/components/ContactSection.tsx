import { motion } from 'motion/react';
import { Mail, MessageCircle, Phone, MapPin, Send } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20 md:py-32 px-4 md:px-6 scroll-mt-28" style={{ contentVisibility: 'auto', containIntrinsicSize: '1000px' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="inline-block px-4 py-2 rounded-full bg-purple-500/10 light:bg-blue-500/10 border border-purple-500/20 light:border-blue-500/20 mb-6"
              >
                <span className="text-sm font-semibold text-purple-300 light:text-blue-600">
                  Get in Touch
                </span>
              </motion.div>

              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-white light:from-gray-900 light:via-blue-600 light:to-gray-900 bg-clip-text text-transparent">
                Let's Build Together
              </h2>
              <p className="text-lg text-gray-400 light:text-gray-600 leading-relaxed">
                Ready to transform your customer conversations? Our team is here to help you get started.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 light:bg-white/80 border border-white/10 light:border-gray-200 hover:border-purple-500/30 light:hover:border-blue-300 transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 light:from-blue-500/20 light:to-purple-500/20 border border-purple-500/30 light:border-blue-500/30">
                  <Mail className="w-5 h-5 text-purple-300 light:text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-white light:text-gray-900 mb-1">Email Us</h3>
                  <a
                    href="mailto:hello@rabbittai.com"
                    className="text-gray-400 light:text-gray-600 hover:text-purple-300 light:hover:text-blue-600 transition-colors"
                  >
                    hello@rabbittai.com
                  </a>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 light:bg-white/80 border border-white/10 light:border-gray-200 hover:border-purple-500/30 light:hover:border-blue-300 transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 light:from-blue-500/20 light:to-purple-500/20 border border-purple-500/30 light:border-blue-500/30">
                  <Phone className="w-5 h-5 text-purple-300 light:text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-white light:text-gray-900 mb-1">Call Us</h3>
                  <a
                    href="tel:+1-800-RABBITT"
                    className="text-gray-400 light:text-gray-600 hover:text-purple-300 light:hover:text-blue-600 transition-colors"
                  >
                    +1 (800) RABBITT
                  </a>
                </div>
              </motion.div>

              {/* Chat */}
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 light:bg-white/80 border border-white/10 light:border-gray-200 hover:border-purple-500/30 light:hover:border-blue-300 transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 light:from-blue-500/20 light:to-purple-500/20 border border-purple-500/30 light:border-blue-500/30">
                  <MessageCircle className="w-5 h-5 text-purple-300 light:text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-white light:text-gray-900 mb-1">Live Chat</h3>
                  <p className="text-gray-400 light:text-gray-600">
                    Available 24/7 for support
                  </p>
                </div>
              </motion.div>

              {/* Office */}
              <motion.div
                whileHover={{ x: 5 }}
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 light:bg-white/80 border border-white/10 light:border-gray-200 hover:border-purple-500/30 light:hover:border-blue-300 transition-all duration-300"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 light:from-blue-500/20 light:to-purple-500/20 border border-purple-500/30 light:border-blue-500/30">
                  <MapPin className="w-5 h-5 text-purple-300 light:text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-white light:text-gray-900 mb-1">Office</h3>
                  <p className="text-gray-400 light:text-gray-600">
                    San Francisco, CA 94105<br />
                    United States
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative p-8 md:p-10 rounded-2xl bg-white/5 light:bg-white/80 backdrop-blur-sm border border-white/10 light:border-gray-200">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 light:text-gray-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 light:bg-white border border-white/10 light:border-gray-300 text-white light:text-gray-900 placeholder-gray-500 light:placeholder-gray-400 focus:outline-none focus:border-purple-500 light:focus:border-blue-500 transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 light:text-gray-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 light:bg-white border border-white/10 light:border-gray-300 text-white light:text-gray-900 placeholder-gray-500 light:placeholder-gray-400 focus:outline-none focus:border-purple-500 light:focus:border-blue-500 transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 light:text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 light:bg-white border border-white/10 light:border-gray-300 text-white light:text-gray-900 placeholder-gray-500 light:placeholder-gray-400 focus:outline-none focus:border-purple-500 light:focus:border-blue-500 transition-colors"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 light:text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 rounded-lg bg-white/5 light:bg-white border border-white/10 light:border-gray-300 text-white light:text-gray-900 placeholder-gray-500 light:placeholder-gray-400 focus:outline-none focus:border-purple-500 light:focus:border-blue-500 transition-colors"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 light:text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 light:bg-white border border-white/10 light:border-gray-300 text-white light:text-gray-900 placeholder-gray-500 light:placeholder-gray-400 focus:outline-none focus:border-purple-500 light:focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full px-8 py-4 rounded-lg bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 light:from-indigo-700 light:via-blue-700 light:to-cyan-600 text-white font-semibold hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
