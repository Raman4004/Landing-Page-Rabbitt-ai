import { Navigation } from '../components/Navigation';
import { PremiumBackground } from '../components/PremiumBackground';
import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import image28 from '../../imports/image-28.png';
import image29 from '../../imports/image-29.png';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useTheme } from '../contexts/ThemeContext';
import { useIsMobile } from '../components/ui/use-mobile';
import { lazy, Suspense } from 'react';

const Footer = lazy(() =>
  import('../components/Footer').then((mod) => ({ default: mod.Footer }))
);
const ConstellationBackground = lazy(() =>
  import('../components/ConstellationBackground').then((mod) => ({ default: mod.ConstellationBackground }))
);
const WhiteParticles = lazy(() =>
  import('../components/WhiteParticles').then((mod) => ({ default: mod.WhiteParticles }))
);

export function BlogPage() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const showEnhancedEffects = !isMobile && !prefersReducedMotion;

  usePageMeta({
    title: 'Rabbitt AI Blog | Voice AI Insights, Guides, and Case Studies',
    description:
      'Read Rabbitt AI blog posts on conversational AI strategy, enterprise voice automation, implementation guides, and customer support case studies.',
    path: '/blog',
    type: 'article',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'Rabbitt AI Blog',
      description:
        'Insights, updates, and implementation guides on AI voice agents and enterprise conversational automation.',
      publisher: {
        '@type': 'Organization',
        name: 'Rabbitt AI',
      },
      url: 'https://rabbittai.com/blog',
    },
  });

  const featuredPost = {
    title: 'The Future of AI Voice Agents in Customer Service',
    excerpt: 'Discover how AI-powered voice agents are revolutionizing customer interactions with natural conversations, instant responses, and seamless integrations.',
    image: image28,
    date: 'April 20, 2026',
    readTime: '8 min read',
    category: 'AI Technology',
  };

  const blogPosts = [
    {
      id: 1,
      title: 'How Rabbitt AI Increased Customer Satisfaction by 98%',
      excerpt: 'Learn how leading companies are leveraging AI voice agents to deliver exceptional customer experiences and boost satisfaction rates.',
      image: image29,
      date: 'April 18, 2026',
      readTime: '6 min read',
      category: 'Case Study',
    },
    {
      id: 2,
      title: '10 Ways AI Voice Agents Transform Healthcare',
      excerpt: 'Explore the innovative applications of AI voice technology in healthcare, from appointment scheduling to patient care coordination.',
      image: image28,
      date: 'April 15, 2026',
      readTime: '7 min read',
      category: 'Healthcare',
    },
    {
      id: 3,
      title: 'Building Conversational AI: Best Practices',
      excerpt: 'A comprehensive guide to implementing conversational AI that feels natural, responds intelligently, and delivers real business value.',
      image: image29,
      date: 'April 12, 2026',
      readTime: '10 min read',
      category: 'Developer Guide',
    },
    {
      id: 4,
      title: 'E-commerce Revolution: AI-Powered Sales Assistants',
      excerpt: 'Discover how AI voice agents are transforming online shopping experiences with personalized recommendations and instant support.',
      image: image28,
      date: 'April 10, 2026',
      readTime: '5 min read',
      category: 'E-commerce',
    },
    {
      id: 5,
      title: 'Voice AI Security: Protecting User Privacy',
      excerpt: 'Understanding the security measures and privacy protocols that make AI voice agents safe and trustworthy for enterprise use.',
      image: image29,
      date: 'April 8, 2026',
      readTime: '9 min read',
      category: 'Security',
    },
    {
      id: 6,
      title: 'The ROI of AI Voice Automation',
      excerpt: 'Real numbers and insights on how businesses are achieving significant ROI through AI voice automation and customer service optimization.',
      image: image28,
      date: 'April 5, 2026',
      readTime: '6 min read',
      category: 'Business',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0416] light:bg-white text-white light:text-gray-900 overflow-x-hidden transition-colors duration-500 relative">
      <a
        href="#blog-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-slate-900 focus:shadow-lg focus:outline focus:outline-2 focus:outline-[#0062ff]"
      >
        Skip to main content
      </a>

      {/* Premium Backgrounds */}
      <PremiumBackground />
      {showEnhancedEffects && (
        <Suspense fallback={null}>
          <ConstellationBackground />
          {theme === 'dark' && <WhiteParticles />}
        </Suspense>
      )}

      <div className="relative z-10">
        <Navigation />

        <main id="blog-main-content" tabIndex={-1} className="pt-32 pb-20 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8 }}
              className="text-center mb-16 md:mb-20"
            >
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 light:bg-blue-50/80 border border-white/10 light:border-blue-200 backdrop-blur-sm mb-6">
                <Sparkles className="w-5 h-5 text-purple-400 light:text-blue-600" aria-hidden="true" />
                <span className="text-sm md:text-base text-gray-300 light:text-blue-700 font-medium">
                  Insights & Updates
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-white light:from-gray-900 light:via-blue-600 light:to-gray-900 bg-clip-text text-transparent text-balance">
                Rabbitt AI Blog
              </h1>
              <p className="text-lg md:text-xl text-gray-400 light:text-gray-600 max-w-3xl mx-auto">
                Stay updated with the latest trends, insights, and innovations in AI voice technology
              </p>
            </motion.div>

            {/* Featured Post */}
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.2 }}
              className="mb-20 group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-3xl bg-white/5 light:bg-white/80 backdrop-blur-xl border border-white/10 light:border-gray-200 p-1">
                <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-2xl">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    width={1600}
                    height={900}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <div className="inline-block px-4 py-2 rounded-full bg-purple-500/20 light:bg-blue-500/20 backdrop-blur-md border border-purple-400/30 light:border-blue-400/30 mb-4">
                      <span className="text-sm font-semibold text-purple-300 light:text-blue-600">
                        {featuredPost.category}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
                      {featuredPost.title}
                    </h2>
                    <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-3xl">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center gap-6 text-sm text-gray-400">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>{featuredPost.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" aria-hidden="true" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Blog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.1 * index }}
                  className="group cursor-pointer"
                >
                  <div className="h-full rounded-2xl bg-white/5 light:bg-white/80 backdrop-blur-xl border border-white/10 light:border-gray-200 overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-purple-400/50 light:hover:border-blue-400/50 hover:shadow-2xl hover:shadow-purple-500/20 light:hover:shadow-blue-500/20">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="inline-block px-3 py-1.5 rounded-full bg-purple-500/20 light:bg-blue-500/20 backdrop-blur-md border border-purple-400/30 light:border-blue-400/30 text-xs font-semibold text-purple-300 light:text-blue-600">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 text-white light:text-gray-900 group-hover:text-purple-400 light:group-hover:text-blue-600 transition-colors duration-300">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-400 light:text-gray-600 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-white/10 light:border-gray-200">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs text-gray-500 light:text-gray-500">
                            <Calendar className="w-3 h-3" aria-hidden="true" />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500 light:text-gray-500">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <motion.div
                          whileHover={{ x: 5 }}
                          className="text-purple-400 light:text-blue-600"
                        >
                          <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            {/* Newsletter Section */}
            <motion.section
              initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.4 }}
              className="mt-20 md:mt-24"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 light:from-blue-600/20 light:to-purple-600/20 backdrop-blur-xl border border-white/10 light:border-gray-200 p-12 md:p-16 text-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]" />
                <div className="relative z-10">
                  <TrendingUp className="w-12 h-12 mx-auto mb-6 text-purple-400 light:text-blue-600" aria-hidden="true" />
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white light:text-gray-900">
                    Subscribe to Our Newsletter
                  </h2>
                  <p className="text-lg text-gray-300 light:text-gray-600 mb-8 max-w-2xl mx-auto">
                    Get the latest insights, updates, and exclusive content delivered straight to your inbox
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      autoComplete="email"
                      spellCheck={false}
                      inputMode="email"
                      className="flex-1 px-6 py-4 rounded-xl bg-white/10 light:bg-white border border-white/20 light:border-gray-300 text-white light:text-gray-900 placeholder-gray-400 light:placeholder-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] backdrop-blur-sm"
                    />
                    <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 light:from-blue-600 light:to-purple-600 text-white font-semibold hover:shadow-2xl hover:shadow-purple-500/30 light:hover:shadow-blue-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0062ff] transition-[box-shadow] duration-300">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </div>
  );
}
