'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function DisputesPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    disputeType: '',
    jobTitle: '',
    otherParty: '',
    description: '',
    evidence: '',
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

    // Simulate submission
    setTimeout(() => {
      setStatusMessage({ 
        message: 'Dispute submitted successfully! Our mediation team will contact you within 24 hours.', 
        type: 'success' 
      });
      setFormData({
        name: '',
        phone: '',
        disputeType: '',
        jobTitle: '',
        otherParty: '',
        description: '',
        evidence: '',
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const disputeTypes = [
    'Payment Not Received',
    'Incomplete Work',
    'Quality Issues',
    'Contract Violation',
    'Miscommunication',
    'Other'
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Submit Dispute',
      description: 'Fill out the form with all relevant details and evidence',
      icon: '📝',
      color: 'from-red-500 to-orange-500',
    },
    {
      step: 2,
      title: 'Review Process',
      description: 'Our mediation team reviews both sides within 24 hours',
      icon: '🔍',
      color: 'from-orange-500 to-amber-500',
    },
    {
      step: 3,
      title: 'Mediation Call',
      description: 'We facilitate a fair discussion between both parties',
      icon: '📞',
      color: 'from-amber-500 to-yellow-500',
    },
    {
      step: 4,
      title: 'Resolution',
      description: 'Reach a fair agreement with our guidance and support',
      icon: '✅',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const successStories = [
    {
      name: 'Rajesh Kumar',
      issue: 'Payment Dispute',
      resolution: 'Received full payment within 3 days after mediation',
      rating: 5,
    },
    {
      name: 'Meera Sharma',
      issue: 'Work Quality',
      resolution: 'Employer agreed to additional work to meet standards',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      issue: 'Contract Terms',
      resolution: 'Both parties reached a fair compromise on timeline',
      rating: 5,
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Unique Animated Background - Ripple Effect */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 dark:from-gray-900 dark:via-red-900/10 dark:to-gray-900">
        {/* Concentric circles animation */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border-2"
            animate={{
              scale: [1, 2, 3, 4],
              opacity: [0.5, 0.3, 0.1, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 1.3,
              ease: 'easeOut',
            }}
            style={{
              width: '200px',
              height: '200px',
              left: '50%',
              top: '30%',
              marginLeft: '-100px',
              marginTop: '-100px',
              borderColor: `rgba(239, 68, 68, ${0.3 - i * 0.05})`,
            }}
          />
        ))}

        {/* Floating balance scales */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`scale-${i}`}
            className="absolute text-6xl opacity-10"
            animate={{
              y: [0, -50, 0],
              rotate: [-10, 10, -10],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 2,
            }}
            style={{
              left: `${20 + i * 20}%`,
              top: `${15 + i * 15}%`,
            }}
          >
            ⚖️
          </motion.div>
        ))}

        {/* Gradient mesh */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(239, 68, 68, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(249, 115, 22, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 40% 20%, rgba(245, 158, 11, 0.1) 0%, transparent 50%)
            `,
          }}
        />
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
                rotate: [-5, 5, -5],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              ⚖️
            </motion.div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              Dispute Resolution
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Fair and fast mediation for payment disputes, work quality issues, and contract disagreements. Our expert team ensures both workers and employers get justice.
            </p>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
          >
            {[
              { number: '95%', label: 'Success Rate', icon: '✅' },
              { number: '24hrs', label: 'Response Time', icon: '⏱️' },
              { number: '500+', label: 'Cases Resolved', icon: '📊' },
              { number: '4.8/5', label: 'Satisfaction', icon: '⭐' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl text-center"
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
              How Mediation Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {howItWorks.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="relative"
                >
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl h-full">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-3xl mb-4 mx-auto shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      {item.icon}
                    </motion.div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-400 dark:text-gray-600 mb-2">
                        {item.step}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {index < howItWorks.length - 1 && (
                    <motion.div
                      className="hidden lg:block absolute top-1/2 -right-3 text-3xl text-orange-400"
                      animate={{ x: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      →
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Dispute Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 mb-16"
          >
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Submit a Dispute
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Our mediation team will review your case and contact you within 24 hours
              </p>
            </div>

            {/* Status Message */}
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
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                {/* Dispute Type */}
                <div>
                  <label htmlFor="disputeType" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Type of Dispute *
                  </label>
                  <select
                    id="disputeType"
                    name="disputeType"
                    value={formData.disputeType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  >
                    <option value="">Select dispute type...</option>
                    {disputeTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Job Title */}
                <div>
                  <label htmlFor="jobTitle" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Job/Project Title *
                  </label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>

                {/* Other Party */}
                <div className="md:col-span-2">
                  <label htmlFor="otherParty" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                    Other Party Name (Worker/Employer) *
                  </label>
                  <input
                    type="text"
                    id="otherParty"
                    name="otherParty"
                    value={formData.otherParty}
                    onChange={handleInputChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Detailed Description of the Issue *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  placeholder="Explain what happened, when it occurred, and what resolution you're seeking..."
                  className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg resize-none"
                />
              </div>

              {/* Evidence */}
              <div>
                <label htmlFor="evidence" className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                  Supporting Evidence (Optional)
                </label>
                <textarea
                  id="evidence"
                  name="evidence"
                  value={formData.evidence}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="List any photos, messages, receipts, or witnesses that support your case..."
                  className="w-full px-5 py-4 rounded-xl border-2 border-red-200 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-all duration-300 text-lg resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="w-full px-8 py-5 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-full font-bold text-xl shadow-xl hover:shadow-2xl disabled:opacity-50 transition-all duration-300"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-3">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    >
                      ⚙️
                    </motion.span>
                    Submitting Dispute...
                  </span>
                ) : (
                  '⚖️ Submit for Mediation'
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Success Stories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Success Stories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {successStories.map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">👤</div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                        {story.name}
                      </h3>
                      <p className="text-sm text-red-600 dark:text-red-400">
                        {story.issue}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4 italic">
                    "{story.resolution}"
                  </p>
                  <div className="flex gap-1">
                    {[...Array(story.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xl">⭐</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 rounded-3xl p-12 shadow-2xl text-center text-white"
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🤝
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Need Immediate Assistance?
            </h2>
            <p className="text-xl mb-8 leading-relaxed opacity-90">
              For urgent disputes or questions about the mediation process, our support team is available to help you right away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white text-red-600 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300"
                >
                  Contact Support
                </motion.button>
              </Link>
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-transparent border-3 border-white text-white rounded-full font-bold text-xl hover:bg-white/10 transition-all duration-300"
                >
                  Learn More
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
