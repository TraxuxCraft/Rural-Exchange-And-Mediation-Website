'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebase'; 

export default function ExchangePage() {
  
  const [formData, setFormData] = useState({
    Name: '',
    Phone: '',
    Skill: '',
    Village: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ message: '', type: '' });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage({ message: '', type: '' });

    if (!formData.Name || !formData.Phone || !formData.Skill) {
      setStatusMessage({ message: 'Please fill in Name, Phone, and Skill.', type: 'error' });
      setIsSubmitting(false);
      return;
    }
    
    try {
      await addDoc(collection(db, "Workers"), {
        Name: formData.Name,
        Phone: formData.Phone,
        Skill: formData.Skill,
        Village: formData.Village,
        Rating: 5.0,
        Status: 'Available', 
        registeredAt: new Date(),
      });
      
      setStatusMessage({ message: 'Registration successful! You are now live on the network.', type: 'success' });
      setFormData({ Name: '', Phone: '', Skill: '', Village: '' }); 

    } catch (error) {
      console.error("Firebase write error:", error);
      setStatusMessage({ message: 'Database error: Could not connect to the network.', type: 'error' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const benefits = [
    {
      title: 'Guaranteed Payment',
      description: 'Your pay is tracked and mediated by our platform, ensuring fairness.',
      icon: '💰',
    },
    {
      title: 'Local Matching',
      description: 'We connect you with job demand specifically in your local village/area.',
      icon: '🏡',
    },
    {
      title: 'Trusted Rating',
      description: 'Build a reputation score that gets you better, higher-paying jobs.',
      icon: '⭐',
    },
    {
      title: 'Fair Mediation',
      description: 'If disputes arise, our system helps resolve issues quickly and ethically.',
      icon: '🤝',
    },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-gray-900">
        <motion.div
          className="absolute inset-0"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(20, 184, 166, 0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Rural Labor Network
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Connect directly with local employers. Register your skills today to find work immediately and fairly.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* WORKER REGISTRATION FORM - THE CORE OF THE PAGE */}
      <section className="py-20 bg-gradient-to-br from-white via-teal-50/30 to-blue-50/30 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Worker Network Registration
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Join our network to be instantly matched with employers in your area.
            </p>
          </motion.div>

          {/* Registration Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Status Message Display */}
            {statusMessage.message && (
              <div
                className={`p-4 mb-6 rounded-lg font-semibold ${
                  statusMessage.type === 'success'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                }`}
              >
                {statusMessage.message}
              </div>
            )}

            {/* Input Field: Name */}
            <div className="mb-6">
              <label htmlFor="Name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name (Required)
              </label>
              <input
                type="text"
                id="Name"
                name="Name"
                value={formData.Name}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Input Field: Phone */}
            <div className="mb-6">
              <label htmlFor="Phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Mobile Number (Required)
              </label>
              <input
                type="tel"
                id="Phone"
                name="Phone"
                value={formData.Phone}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Input Field: Skill */}
            <div className="mb-6">
              <label htmlFor="Skill" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Primary Skill (e.g., Mason, Plumber, Farm Hand)
              </label>
              <input
                type="text"
                id="Skill"
                name="Skill"
                value={formData.Skill}
                onChange={handleInputChange}
                required
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Input Field: Village */}
            <div className="mb-8">
              <label htmlFor="Village" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Village/Locality (Optional)
              </label>
              <input
                type="text"
                id="Village"
                name="Village"
                value={formData.Village}
                onChange={handleInputChange}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-full font-bold text-lg shadow-xl disabled:opacity-50 transition-all duration-300"
            >
              {isSubmitting ? 'Registering...' : 'Join the Worker Network'}
            </motion.button>
          </motion.form>
          {/* End Registration Form */}
        </div>
      </section>

      {/* Benefits Section - Kept for professional aesthetic */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-blue-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Our Network?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We provide essential value and trust to the rural labor market.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center h-full hover:shadow-2xl transition-all duration-300">
                  <motion.div
                    className="text-6xl mb-4"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {benefit.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* End Benefits Section */}
    </div>
  );
}