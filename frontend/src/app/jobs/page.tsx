'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const API_URL = process.env.NEXT_PUBLIC_API_GATEWAY_URL;

  useEffect(() => {
    if (!API_URL) {
      setIsLoading(false);
      return;
    }

    const fetchJobs = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error("Failed to fetch job data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, [API_URL]);

  // Filter jobs based on skill and search term
  const filteredJobs = jobs.filter(job => {
    const matchesSkill = selectedSkill === 'all' || job.SkillNeeded?.toLowerCase().includes(selectedSkill.toLowerCase());
    const matchesSearch = job.JobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.Location?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSkill && matchesSearch;
  });

  const skillCategories = ['all', 'mason', 'carpenter', 'plumber', 'electrician', 'farm worker', 'painter', 'welder'];

  return (
    <div className="relative min-h-screen">
      {/* Unique Animated Background - Flowing Waves Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-900 dark:via-blue-900/10 dark:to-gray-900">
        {/* Animated flowing waves */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage: `
              linear-gradient(60deg, rgba(14, 165, 233, 0.05) 25%, transparent 25%, transparent 75%, rgba(14, 165, 233, 0.05) 75%),
              linear-gradient(120deg, rgba(6, 182, 212, 0.05) 25%, transparent 25%, transparent 75%, rgba(6, 182, 212, 0.05) 75%)
            `,
            backgroundSize: '80px 140px',
          }}
        />
        
        {/* Floating gradient orbs */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl opacity-20"
            animate={{
              x: [Math.random() * 400 - 200, Math.random() * 400 - 200],
              y: [Math.random() * 400 - 200, Math.random() * 400 - 200],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              left: `${i * 20}%`,
              top: `${i * 15}%`,
              background: `radial-gradient(circle, ${
                i % 2 === 0 ? 'rgba(14, 165, 233, 0.3)' : 'rgba(6, 182, 212, 0.3)'
              }, transparent)`,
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
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              💼
            </motion.div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
              Available Jobs
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Browse thousands of job opportunities from verified employers. Apply directly and get hired without any middlemen taking a cut from your earnings.
            </p>
          </motion.div>

          {/* Search and Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Search Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  🔍 Search Jobs
                </label>
                <input
                  type="text"
                  placeholder="Search by job title or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                />
              </div>

              {/* Skill Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  🎯 Filter by Skill
                </label>
                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="w-full px-6 py-4 rounded-xl border-2 border-blue-200 dark:border-blue-700 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg capitalize"
                >
                  {skillCategories.map(skill => (
                    <option key={skill} value={skill} className="capitalize">
                      {skill === 'all' ? 'All Skills' : skill}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{filteredJobs.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Jobs Found</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">{jobs.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400">800+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Employers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">150+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Villages</div>
              </div>
            </div>
          </motion.div>

          {/* Jobs Listing */}
          <div className="space-y-6">
            {isLoading ? (
              <div className="text-center py-20">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="inline-block text-6xl mb-4"
                >
                  ⚙️
                </motion.div>
                <p className="text-xl text-gray-600 dark:text-gray-400">Loading available jobs...</p>
              </div>
            ) : filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-l-8 border-blue-500"
                >
                  <div className="p-8">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      {/* Job Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <motion.div
                            className="text-5xl"
                            whileHover={{ rotate: 360, scale: 1.2 }}
                            transition={{ duration: 0.5 }}
                          >
                            💼
                          </motion.div>
                          <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                              {job.JobTitle}
                            </h3>
                            <div className="flex flex-wrap gap-3 text-sm md:text-base">
                              <span className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold">
                                <span>🎯</span>
                                {job.SkillNeeded}
                              </span>
                              <span className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
                                <span>📍</span>
                                {job.Location}
                              </span>
                              <span className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400">
                                <span>👤</span>
                                Posted by: {job.PostedBy}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {job.Description && (
                          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-4">
                            {job.Description}
                          </p>
                        )}

                        <div className="flex items-center gap-3">
                          <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                            job.Status === 'Open' 
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400'
                          }`}>
                            {job.Status === 'Open' ? '✅ Open' : '⏸️ Filled'}
                          </span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            Posted recently
                          </span>
                        </div>
                      </div>

                      {/* Apply Button */}
                      <div className="flex flex-col gap-3">
                        <Link href={`/apply?job=${encodeURIComponent(job.JobTitle)}&employer=${encodeURIComponent(job.PostedBy)}`}>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap"
                          >
                            Apply Now →
                          </motion.button>
                        </Link>
                        <Link href={`/job-details?id=${index}`}>
                          <button className="px-8 py-3 bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 border-2 border-blue-600 dark:border-blue-400 rounded-full font-semibold hover:bg-blue-50 dark:hover:bg-gray-600 transition-all duration-300 whitespace-nowrap">
                            View Details
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-3xl shadow-xl"
              >
                <div className="text-8xl mb-6">🔍</div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  No Jobs Found
                </h3>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  Try adjusting your search filters or check back later for new opportunities.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedSkill('all');
                  }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 rounded-3xl p-12 shadow-2xl"
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🚀
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Not Finding the Right Job?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Register as a worker and let employers find you! Get job alerts directly to your phone when opportunities match your skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/exchange">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Register as Worker
                </motion.button>
              </Link>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-transparent border-3 border-white text-white rounded-full font-bold text-xl hover:bg-white/10 transition-all duration-300"
                >
                  Contact Support
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
