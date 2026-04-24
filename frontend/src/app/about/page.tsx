'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      description: 'Former rural worker who built this platform to eliminate middlemen and empower workers.',
      image: '👨‍💼',
    },
    {
      name: 'Priya Mehta',
      role: 'Head of Operations',
      description: 'Expert in rural employment systems with 12+ years connecting workers with opportunities.',
      image: '👩‍💼',
    },
    {
      name: 'Amit Singh',
      role: 'Dispute Resolution Lead',
      description: 'Certified mediator ensuring fair treatment for both workers and employers.',
      image: '⚖️',
    },
    {
      name: 'Sunita Devi',
      role: 'Community Manager',
      description: 'Building trust and support networks across 150+ rural villages.',
      image: '🤝',
    },
  ];

  const values = [
    {
      title: 'Fairness',
      description: 'Every worker deserves fair wages and direct payment without middlemen taking cuts.',
      icon: '⚖️',
    },
    {
      title: 'Transparency',
      description: 'Open communication and clear terms between workers and employers at all times.',
      icon: '🔍',
    },
    {
      title: 'Empowerment',
      description: 'Giving rural workers control over their careers and financial independence.',
      icon: '💪',
    },
    {
      title: 'Trust',
      description: 'Building reliable connections through verified profiles and community ratings.',
      icon: '✅',
    },
  ];

  const milestones = [
    { year: '2020', event: 'Platform founded to eliminate labor exploitation' },
    { year: '2021', event: 'Reached 500 registered workers across 20 villages' },
    { year: '2022', event: 'Launched dispute resolution system with 95% success rate' },
    { year: '2023', event: 'Expanded to 150+ villages with 2,500+ active workers' },
    { year: '2024', event: 'Facilitated 5,000+ direct job placements' },
    { year: '2025', event: 'Growing nationwide to connect 10,000+ workers' },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Unique Animated Background - Particle Network */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 dark:from-gray-900 dark:via-emerald-900/10 dark:to-gray-900">
        {/* Connecting dots pattern */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-emerald-400/40 rounded-full"
            animate={{
              x: [Math.random() * 100, Math.random() * 100],
              y: [Math.random() * 100, Math.random() * 100],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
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
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🌟
            </motion.div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
              About Our Platform
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Empowering rural workers through direct connections with employers. No middlemen, no exploitation—just fair opportunities and honest work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl"
            >
              <div className="inline-block p-4 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl mb-6">
                <span className="text-5xl">🎯</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                To eliminate exploitation in rural labor markets by connecting workers directly with employers. We believe every worker deserves fair wages, transparent terms, and dignified employment without middlemen taking unfair cuts.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                Through technology and community trust, we're building a platform where skills meet opportunities, disputes are resolved fairly, and rural workers gain financial independence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl"
            >
              <div className="inline-block p-4 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl mb-6">
                <span className="text-5xl">🚀</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                We envision a future where every rural worker has access to fair employment opportunities, where skills are valued appropriately, and where honest work leads to prosperity without exploitation.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                By 2030, we aim to connect 50,000+ rural workers across 500+ villages, facilitate 100,000+ direct job placements, and establish the gold standard for fair labor practices in rural India.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide every decision we make
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl h-full hover:shadow-2xl transition-all duration-300">
                  <motion.div
                    className="text-6xl mb-4 text-center"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    {value.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3 text-center text-gray-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Milestones in our fight against labor exploitation
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-500 via-green-500 to-teal-500 hidden md:block" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl shadow-xl inline-block"
                    >
                      <div className="text-2xl font-bold text-emerald-600 mb-2">{milestone.year}</div>
                      <p className="text-gray-700 dark:text-gray-300 text-lg">{milestone.event}</p>
                    </motion.div>
                  </div>
                  <div className="w-6 h-6 bg-emerald-500 rounded-full border-4 border-white dark:border-gray-900 flex-shrink-0 z-10 hidden md:block" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Dedicated individuals working to transform rural employment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl text-center hover:shadow-2xl transition-all duration-300">
                  <motion.div
                    className="text-7xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {member.image}
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    {member.name}
                  </h3>
                  <div className="text-emerald-600 dark:text-emerald-400 font-semibold mb-3">
                    {member.role}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 rounded-3xl p-12 md:p-16 shadow-2xl text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
              Our Impact in Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: '2,500+', label: 'Active Workers', icon: '👷' },
                { number: '800+', label: 'Employers', icon: '🏢' },
                { number: '5,000+', label: 'Jobs Completed', icon: '✅' },
                { number: '95%', label: 'Satisfaction Rate', icon: '⭐' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl mb-3">{stat.icon}</div>
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-lg opacity-90">{stat.label}</div>
                </motion.div>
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
              🤝
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Join Our Mission
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed max-w-2xl mx-auto">
              Whether you're a worker seeking fair opportunities or an employer looking for skilled labor, join us in building a fairer rural economy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/exchange">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  Register as Worker
                </motion.button>
              </Link>
              <Link href="/employer">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white dark:bg-gray-800 text-emerald-600 dark:text-emerald-400 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 border-2 border-emerald-600"
                >
                  Post a Job
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
