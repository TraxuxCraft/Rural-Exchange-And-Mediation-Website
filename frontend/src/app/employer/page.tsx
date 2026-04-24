'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebase'; 

export default function EmployerPage() {
  const [formData, setFormData] = useState({
    jobTitle: '',
    skillNeeded: '',
    location: '',
    employerName: '',
    description: '',
    duration: '',
    payment: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ message: '', type: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ message: '', type: '' });

    const requiredFields = ['jobTitle', 'skillNeeded', 'location', 'employerName', 'description'];
    const missingField = requiredFields.find(field => !formData[field as keyof typeof formData]);
    
    if (missingField) {
      setStatusMessage({ message: `Please fill in the required field: ${missingField}.`, type: 'error' });
      setIsSubmitting(false);
      return;
    }

    try {
      await addDoc(collection(db, "Jobs"), {
        JobTitle: formData.jobTitle,
        SkillNeeded: formData.skillNeeded,
        Location: formData.location,
        PostedBy: formData.employerName, 
        Description: formData.description,
        JobDuration: formData.duration,
        PaymentOffered: formData.payment,
        Status: 'Open',
        postedAt: new Date(),
      });

      setStatusMessage({ message: 'Job Posted Successfully! Workers are now being notified.', type: 'success' });
      setFormData({ jobTitle: '', skillNeeded: '', location: '', employerName: '', description: '', duration: '', payment: '' });
    } catch (error) {
      console.error("Firebase write error:", error);
      setStatusMessage({ message: 'Database error: Could not post job to the network.', type: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const benefits = [
    {
      title: 'Direct Access to Workers',
      description: 'Connect with thousands of skilled workers across 150+ villages without any middlemen.',
      icon: '🤝',
    },
    {
      title: 'Verified Profiles',
      description: 'All workers are verified with ratings and reviews from previous employers.',
      icon: '✅',
    },
    {
      title: 'Fair Pricing',
      description: 'Set your own rates and negotiate directly with workers for transparent pricing.',
      icon: '💰',
    },
    {
      title: 'Quick Hiring',
      description: 'Post a job and get responses within hours from qualified workers nearby.',
      icon: '⚡',
    },
    {
      title: 'Dispute Support',
      description: 'Built-in mediation system helps resolve any issues quickly and fairly.',
      icon: '⚖️',
    },
    {
      title: 'Track Progress',
      description: 'Monitor job completion, payments, and worker performance in one dashboard.',
      icon: '📊',
    },
  ];

  const skillOptions = [
    'Mason', 'Carpenter', 'Plumber', 'Electrician', 'Farm Worker',
    'Painter', 'Welder', 'Driver', 'Helper', 'Other'
  ];

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-orange-900/10 dark:to-gray-900">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0px 0px', '60px 60px', '0px 0px'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage: `
              linear-gradient(rgba(251, 146, 60, 0.1) 2px, transparent 2px),
              linear-gradient(90deg, rgba(251, 146, 60, 0.1) 2px, transparent 2px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            animate={{
              y: [0, -100, 0],
              x: [0, 50, 0],
              rotate: [0, 180, 360],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
            style={{
              width: `${60 + i * 20}px`,
              height: `${60 + i * 20}px`,
              left: `${10 + i * 12}%`,
              top: `${10 + i * 10}%`,
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              background: `linear-gradient(135deg, rgba(251, 146, 60, 0.2), rgba(245, 158, 11, 0.2))`,
            }}
          />
        ))}
      </div>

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
                rotate: [0, -10, 10, 0],
                scale: [1, 1.15, 1]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🏢
            </motion.div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Employer Portal
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Post jobs, hire skilled workers directly, and manage your workforce efficiently. No middlemen, no hidden fees—just direct connections with trusted rural workers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <motion.div
                  className="text-5xl mb-4"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  {benefit.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12"
          >
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Post a New Job
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Fill out the details below and connect with qualified workers in minutes
              </p>
            </div>

            {statusMessage.message && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 mb-8 rounded-xl font-semibold text-lg ${
                  statusMessage.type === 'success'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                }`}
              >
                {statusMessage.message}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="jobTitle" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., House Construction Work"
                    className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                <div>
                  <label htmlFor="skillNeeded" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Skill Required *
                  </label>
                  <select
                    id="skillNeeded"
                    name="skillNeeded"
                    value={formData.skillNeeded}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  >
                    <option value="">Select a skill...</option>
                    {skillOptions.map(skill => (
                      <option key={skill} value={skill}>{skill}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="location" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Job Location *
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    placeholder="Village/City name"
                    className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                <div>
                  <label htmlFor="employerName" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Your Name/Company *
                  </label>
                  <input
                    type="text"
                    id="employerName"
                    name="employerName"
                    value={formData.employerName}
                    onChange={handleInputChange}
                    required
                    placeholder="Your name or business name"
                    className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                <div>
                  <label htmlFor="duration" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Job Duration
                  </label>
                  <input
                    type="text"
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., 2 weeks, 1 month"
                    className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                <div>
                  <label htmlFor="payment" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Payment Offered
                  </label>
                  <input
                    type="text"
                    id="payment"
                    name="payment"
                    value={formData.payment}
                    onChange={handleInputChange}
                    placeholder="e.g., ₹500/day"
                    className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Job Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  placeholder="Describe the work requirements, timings, and any other important details..."
                  className="w-full px-5 py-4 rounded-xl border-2 border-orange-200 dark:border-orange-700 focus:border-orange-500 dark:focus:border-orange-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="w-full px-8 py-5 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-full font-bold text-xl shadow-xl hover:shadow-2xl disabled:opacity-50 transition-all duration-300"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      ⚙️
                    </motion.span>
                    Posting Job...
                  </span>
                ) : (
                  '🚀 Post Job & Find Workers'
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Hire workers in 4 simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Post Job', desc: 'Fill out the form with your job requirements', icon: '📝' },
              { step: 2, title: 'Get Responses', desc: 'Qualified workers apply within hours', icon: '📬' },
              { step: 3, title: 'Review & Hire', desc: 'Check profiles, ratings, and select the best fit', icon: '✅' },
              { step: 4, title: 'Complete Work', desc: 'Monitor progress and make secure payments', icon: '💰' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <motion.div
                  className="w-24 h-24 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-4xl font-bold shadow-2xl"
                  animate={{
                    boxShadow: [
                      '0 20px 25px -5px rgba(249, 115, 22, 0.3)',
                      '0 25px 30px -5px rgba(249, 115, 22, 0.5)',
                      '0 20px 25px -5px rgba(249, 115, 22, 0.3)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  {item.icon}
                </motion.div>
                <div className="mb-3 text-5xl font-bold text-orange-600 dark:text-orange-400">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 rounded-3xl p-12 shadow-2xl text-center text-white"
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              📞
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Need Help Getting Started?
            </h2>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              Our support team is here to help you find the perfect workers for your project. Contact us for personalized assistance.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-orange-600 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Contact Support Team
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}