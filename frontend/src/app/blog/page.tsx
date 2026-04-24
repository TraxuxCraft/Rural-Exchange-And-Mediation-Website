'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: 'How to Negotiate Fair Wages as a Rural Worker',
      excerpt: 'Essential tips for workers to ensure they receive fair compensation for their skills and labor without exploitation.',
      author: 'Rajesh Kumar',
      date: 'October 8, 2025',
      readTime: '8 min read',
      category: 'workers',
      image: '💰',
      tags: ['Fair Wages', 'Negotiation', 'Workers Rights'],
    },
    {
      id: 2,
      title: 'Top 10 In-Demand Skills for Rural Employment',
      excerpt: 'Discover which skills are most sought after by employers and how to develop them for better job opportunities.',
      author: 'Priya Mehta',
      date: 'October 5, 2025',
      readTime: '10 min read',
      category: 'skills',
      image: '🛠️',
      tags: ['Skills', 'Training', 'Employment'],
    },
    {
      id: 3,
      title: 'Understanding Your Rights: A Worker\'s Guide',
      excerpt: 'Know your legal rights, payment terms, and what to do if an employer violates your agreement.',
      author: 'Amit Singh',
      date: 'October 3, 2025',
      readTime: '12 min read',
      category: 'legal',
      image: '⚖️',
      tags: ['Legal Rights', 'Protection', 'Advice'],
    },
    {
      id: 4,
      title: 'Success Story: From Daily Wage to Business Owner',
      excerpt: 'How Ramesh used our platform to build his masonry business and now employs 5 workers.',
      author: 'Sunita Devi',
      date: 'October 1, 2025',
      readTime: '7 min read',
      category: 'success',
      image: '🌟',
      tags: ['Success Story', 'Inspiration', 'Growth'],
    },
    {
      id: 5,
      title: 'Employer Guide: Hiring Reliable Rural Workers',
      excerpt: 'Best practices for employers to find, hire, and retain skilled workers for long-term projects.',
      author: 'Vikram Sharma',
      date: 'September 28, 2025',
      readTime: '9 min read',
      category: 'employers',
      image: '🏢',
      tags: ['Hiring', 'Management', 'Best Practices'],
    },
    {
      id: 6,
      title: 'Resolving Payment Disputes: A Step-by-Step Guide',
      excerpt: 'What to do when payment issues arise and how our mediation system helps resolve conflicts fairly.',
      author: 'Amit Singh',
      date: 'September 25, 2025',
      readTime: '11 min read',
      category: 'legal',
      image: '🤝',
      tags: ['Disputes', 'Mediation', 'Solutions'],
    },
    {
      id: 7,
      title: 'Building Your Professional Profile: Tips for Workers',
      excerpt: 'How to create an attractive worker profile that gets you hired faster and for better rates.',
      author: 'Priya Mehta',
      date: 'September 22, 2025',
      readTime: '6 min read',
      category: 'workers',
      image: '📝',
      tags: ['Profile', 'Tips', 'Career'],
    },
    {
      id: 8,
      title: 'The Impact of Direct Hiring on Rural Communities',
      excerpt: 'Research shows how eliminating middlemen increases worker income by 30% on average.',
      author: 'Dr. Anil Verma',
      date: 'September 20, 2025',
      readTime: '15 min read',
      category: 'research',
      image: '📊',
      tags: ['Research', 'Impact', 'Economics'],
    },
    {
      id: 9,
      title: 'Seasonal Work Planning: Maximizing Your Income',
      excerpt: 'Strategic tips for workers to plan their year and maintain steady income across seasons.',
      author: 'Rajesh Kumar',
      date: 'September 18, 2025',
      readTime: '8 min read',
      category: 'workers',
      image: '📅',
      tags: ['Planning', 'Income', 'Strategy'],
    },
  ];

  const categories = [
    { id: 'all', label: 'All Posts', icon: '📚' },
    { id: 'workers', label: 'For Workers', icon: '👷' },
    { id: 'employers', label: 'For Employers', icon: '🏢' },
    { id: 'legal', label: 'Legal & Rights', icon: '⚖️' },
    { id: 'success', label: 'Success Stories', icon: '🌟' },
    { id: 'skills', label: 'Skills & Training', icon: '🛠️' },
  ];

  const featuredPost = blogPosts[0];
  const filteredPosts = selectedCategory === 'all'
    ? blogPosts.slice(1)
    : blogPosts.filter(p => p.category === selectedCategory);

  return (
    <div className="relative min-h-screen">
      {/* Unique Animated Background - Diagonal Stripes */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-violet-900/10 dark:to-gray-900">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                rgba(139, 92, 246, 0.03) 0px,
                rgba(139, 92, 246, 0.03) 10px,
                transparent 10px,
                transparent 20px
              ),
              repeating-linear-gradient(
                -45deg,
                rgba(124, 58, 237, 0.03) 0px,
                rgba(124, 58, 237, 0.03) 10px,
                transparent 10px,
                transparent 20px
              )
            `,
          }}
        />

        {/* Floating book icons */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-10"
            animate={{
              y: [0, -80, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 2,
            }}
            style={{
              left: `${15 + i * 15}%`,
              top: `${10 + i * 12}%`,
            }}
          >
            📖
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              📚
            </motion.div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Knowledge Hub
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Expert advice, success stories, and practical guides for rural workers and employers navigating the job market
            </p>
          </motion.div>

          {/* Featured Post */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="mb-16"
          >
            <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-80 lg:h-auto bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                  <motion.div
                    className="text-9xl"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {featuredPost.image}
                  </motion.div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-block px-4 py-2 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-sm font-bold mb-4 self-start">
                    ⭐ Featured Article
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {featuredPost.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                    {featuredPost.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-gray-600 dark:text-gray-400 mb-6">
                    <span className="font-semibold">{featuredPost.author}</span>
                    <span>•</span>
                    <span>{featuredPost.date}</span>
                    <span>•</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 self-start"
                  >
                    Read Full Article →
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12"
          >
            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg'
                      : 'bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 shadow-md'
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  {category.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                  {/* Post Image */}
                  <div className="h-56 bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
                    <motion.div
                      className="text-8xl"
                      whileHover={{ scale: 1.2, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {post.image}
                    </motion.div>
                  </div>

                  {/* Post Content */}
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>

                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
                        <span className="font-semibold">{post.author}</span>
                        <span>{post.readTime}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">{post.date}</span>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="text-violet-600 dark:text-violet-400 font-semibold hover:underline"
                        >
                          Read More →
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-violet-600 to-purple-600 p-12 md:p-16 rounded-3xl shadow-2xl text-white text-center"
          >
            <motion.div
              className="text-6xl mb-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              📬
            </motion.div>
            <h2 className="text-4xl font-bold mb-4">Stay Informed</h2>
            <p className="text-xl mb-8 opacity-90">
              Get weekly tips, success stories, and job market insights delivered to your inbox
            </p>
            <form className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="px-8 py-4 bg-white text-violet-600 rounded-full font-bold hover:shadow-xl transition-all duration-300 whitespace-nowrap"
                >
                  Subscribe
                </motion.button>
              </div>
              <p className="text-sm mt-4 opacity-75">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">
              Popular Topics
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {['Fair Wages', 'Worker Rights', 'Job Search', 'Skills Training', 'Legal Advice', 'Success Stories', 'Dispute Resolution', 'Career Growth', 'Employment Tips', 'Rural Jobs', 'Payment Issues', 'Hiring Guide'].map((tag, index) => (
                <motion.button
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-violet-100 dark:hover:bg-violet-900/30 hover:text-violet-700 dark:hover:text-violet-300 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  #{tag}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🚀
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Ready to Take Action?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
              Armed with knowledge, take the next step in your journey. Find jobs, hire workers, or get help with disputes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/jobs">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  Browse Jobs
                </motion.button>
              </Link>
              <Link href="/exchange">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white dark:bg-gray-800 text-violet-600 dark:text-violet-400 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-violet-600"
                >
                  Register Now
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
