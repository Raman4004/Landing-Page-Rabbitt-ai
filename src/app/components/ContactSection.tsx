import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

const contactItems: Array<{ title: string; lines: string[]; href?: string }> = [
  {
    title: 'Email Us',
    lines: ['voice@rabbitt.ai'],
    href: 'mailto:voice@rabbitt.ai',
  },
  {
    title: 'Call Us',
    lines: ['+1 (800) RABBITT'],
    href: 'tel:+1-800-RABBITT',
  },
  {
    title: 'Office',
    lines: ['Location: No. 7/25, 3rd Floor, Kirti Nagar Industrial Area, New Delhi - 1100015, Kirti Nagar Metro Station (Falls on Blue Line & Green Line)'],
  },
];

export function ContactSection() {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === 'submitting') {
      return;
    }

    setSubmitState('submitting');
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    setSubmitState('success');
  };

  return (
    <section id="contact" className="relative py-20 md:py-32 px-4 md:px-6 scroll-mt-28" style={{ contentVisibility: 'auto', containIntrinsicSize: '1000px' }} aria-labelledby="contact-heading">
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
                className="inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
              >
                <span className="text-sm font-semibold text-[#0062ff] dark:text-blue-300">
                  Get in Touch
                </span>
              </motion.div>

              <h2 id="contact-heading" className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-[#0f172a] via-[#0062ff] to-[#0ea5e9] dark:from-white dark:via-blue-300 dark:to-cyan-200 bg-clip-text text-transparent text-balance">
                Let's Build Together
              </h2>
              <p className="text-lg text-slate-600 dark:text-gray-400 leading-relaxed">
                Ready to transform your customer conversations? Our team is here to help you get started.
              </p>
            </div>

            <div className="space-y-4" role="list" aria-label="Contact channels">
              {contactItems.map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ x: 5 }}
                  className="p-5 rounded-xl bg-white/85 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-blue-300 transition-colors duration-300"
                  role="listitem"
                >
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-slate-600 dark:text-gray-400 hover:text-[#0062ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 rounded-sm transition-colors"
                    >
                      {item.lines[0]}
                    </a>
                  ) : (
                    <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
                      {item.lines.join(' • ')}
                    </p>
                  )}
                </motion.div>
              ))}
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
            <div className="relative p-8 md:p-10 rounded-2xl bg-white/90 dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      autoComplete="given-name"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:border-[#0062ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      autoComplete="family-name"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:border-[#0062ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    spellCheck={false}
                    inputMode="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:border-[#0062ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] transition-colors"
                    placeholder="john@company.com…"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    autoComplete="organization"
                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:border-[#0062ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] transition-colors"
                    placeholder="Your company…"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-white/5 border border-slate-300 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:border-[#0062ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] transition-colors resize-none"
                    placeholder="Tell us about your project…"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="w-full px-8 py-4 rounded-lg bg-[#0062ff] light:bg-[#050e21] text-white font-semibold hover:bg-[#0056e0] light:hover:bg-[#0a1a3a] disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] focus-visible:outline-offset-2 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <span>{submitState === 'submitting' ? 'Sending…' : submitState === 'success' ? 'Message Sent' : 'Send Message'}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </motion.button>

                <p id="contact-form-status" className="text-sm text-slate-600 dark:text-gray-400" aria-live="polite">
                  {submitState === 'success'
                    ? 'Thanks. Your message has been captured and the team will follow up shortly.'
                    : 'Prefer email? Reach us directly at voice@rabbitt.ai.'}
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
