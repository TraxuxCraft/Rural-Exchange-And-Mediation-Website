'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { collection, getDocs, query } from 'firebase/firestore'; 
import { db } from '../firebase'; 

export default function Home() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false); 

  useEffect(() => {
    setIsMounted(true);

    const fetchJobs = async () => {
      try {
        const jobsQuery = query(collection(db, 'Jobs')); 
        const querySnapshot = await getDocs(jobsQuery);
        
        const jobList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        
        setJobs(jobList);
      } catch (error) {
        console.error("Firebase fetch error:", error);
        setJobs([]); 
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobs();
  }, []); 


  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      title: 'Direct Job Matching',
      description: 'Connect workers with employers instantly based on skills and location—no middlemen, no delays.',
      icon: '🎯',
      color: 'from-green-500 to-emerald-600',
    },
    {
      title: 'Fair Payment System',
      description: 'Transparent pricing and secure payment tracking ensure workers get paid fairly and on time.',
      icon: '💰',
      color: 'from-teal-500 to-cyan-600',
    },
    {
      title: 'Dispute Resolution',
      description: 'Built-in mediation system helps resolve payment and work quality issues quickly and fairly.',
      icon: '⚖️',
      color: 'from-amber-500 to-orange-600',
    },
    {
      title: 'Trust & Ratings',
      description: 'Community-based rating system builds trust between workers and employers over time.',
      icon: '⭐',
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Mobile Accessible',
      description: 'Easy-to-use platform works on any device, even with slow internet connections.',
      icon: '📱',
      color: 'from-violet-500 to-purple-600',
    },
    {
      title: 'Local Network',
      description: 'Find work opportunities in your village or nearby areas with location-based matching.',
      icon: '📍',
      color: 'from-orange-500 to-red-600',
    },
  ];

  const stats = [
    { number: '2,500+', label: 'Active Workers' },
    { number: '800+', label: 'Registered Employers' },
    { number: '5,000+', label: 'Jobs Completed' },
    { number: '150+', label: 'Villages Connected' },
  ];

  const testimonials = [
    {
      name: 'Ramesh Patel',
      location: 'Vadodara, Gujarat',
      text: 'I found 3 masonry jobs in my village within a week! No contractor taking cuts. Direct payment from employers. This platform changed my family\'s life.',
      rating: 5,
      image: '👨',
    },
    {
      name: 'Sunita Devi',
      location: 'Patna, Bihar',
      text: 'As a farm worker, I always struggled to find consistent work. Now I get job alerts on my phone and can choose the best opportunities.',
      rating: 5,
      image: '👩',
    },
    {
      name: 'Arjun Singh',
      location: 'Jaipur, Rajasthan',
      text: 'The dispute resolution feature saved me when an employer refused to pay. The platform mediated and I got my full payment within 3 days.',
      rating: 5,
      image: '👨',
    },
  ];

  return (
    <div className="relative">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-gray-900 dark:via-green-900/20 dark:to-gray-900">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              x: [0, 100, 0],
              y: [0, -100, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-green-300/30 to-transparent rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
              x: [0, -100, 0],
              y: [0, 100, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-emerald-300/30 to-transparent rounded-full blur-3xl"
          />
          
          {isMounted && [...Array(20)].map((_, i) => ( 
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-green-400/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
          
          <motion.div
            className="absolute w-96 h-96 bg-gradient-to-r from-teal-300/20 to-green-300/20 rounded-full blur-3xl pointer-events-none"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Rural Worker Exchange
            </motion.h1>
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-8 text-gray-800 dark:text-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Direct Job Connections
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Connecting rural workers with employers directly. Find jobs easily, hire trusted workers, and resolve disputes fairly—all without middlemen.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Link href="/jobs">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Find Jobs Now
                </motion.button>
              </Link>
              <Link href="/exchange">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-green-600 dark:text-green-400 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-green-600"
                >
                  Register as Worker
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute top-20 left-10 hidden xl:block pointer-events-none opacity-60"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{ zIndex: 1 }}
          >
            <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl shadow-lg flex items-center justify-center text-3xl">
              🌱
            </div>
          </motion.div>
          <motion.div
            className="absolute bottom-32 right-10 hidden xl:block pointer-events-none opacity-60"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{ zIndex: 1 }}
          >
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl shadow-lg flex items-center justify-center text-4xl">
              🍃
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-green-600 rounded-full flex justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-green-600 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>
      
      <motion.div
        className="mt-20 pt-10 border-t border-green-200 dark:border-gray-700 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-100 text-center">
          ⚡ Live Labor Exchange Board
        </h3>

        {isLoading ? (
          <p className="text-center text-green-600 dark:text-green-400">Loading open jobs from the backend...</p>
        ) : jobs.length > 0 ? (
          <div className="space-y-4">
            {jobs.slice(0, 3).map((job, index) => (
              <motion.div
                key={job.id} 
                className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md border-l-4 border-emerald-500 flex justify-between items-center"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div>
                  <h4 className="font-bold text-lg text-gray-900 dark:text-white">{job.JobTitle}</h4> 
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {job.SkillNeeded} needed in {job.Location} - Pay: {job.PaymentOffered || 'Negotiable'}
                  </p>
                </div>
                <Link href={`/jobs/${job.id}`}>
                  <span className="text-sm font-semibold text-white bg-green-500 hover:bg-green-600 px-3 py-1 rounded transition-colors cursor-pointer">
                    Apply
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 dark:text-gray-400">No open job listings right now. Post one today!</p>
        )}
        
        <Link href="/jobs">
            <p className="mt-4 text-sm font-semibold text-green-600 hover:text-green-700 cursor-pointer text-center">
                View All Listings →
            </p>
        </Link>
      </motion.div>


      <section className="relative py-20 md:py-32 bg-gradient-to-br from-white via-green-50/50 to-emerald-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Why We're Different
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Focusing on trust, fairness, and direct rural connections.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative group h-full">
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300`} />
                  <div className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl h-full">
                    <motion.div
                      className="text-6xl mb-4"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-lg md:text-xl text-green-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-32 bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-green-200 to-emerald-200 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
              scale: [1.2, 1, 1.2],
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-tl from-teal-200 to-cyan-200 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Worker Stories
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Real stories from workers who found fair work and reliable labor through our network.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl h-full relative">
                  <motion.div
                    className="absolute -top-4 -right-4 text-6xl"
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  >
                    💬
                  </motion.div>
                  <div className="flex items-center mb-4">
                    <div className="text-5xl mr-4">{testimonial.image}</div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.2 + i * 0.1 }}
                        className="text-yellow-400 text-xl"
                      >
                        ⭐
                      </motion.span>
                    ))}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-32 bg-gradient-to-br from-teal-50 via-green-50 to-emerald-50 dark:from-gray-900 dark:via-teal-900/20 dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Your journey in four simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Register', desc: 'Sign up as a Worker or Employer.', icon: '📝' },
              { step: 2, title: 'Post / Find', desc: 'Employers post jobs; Workers get matching alerts.', icon: '📬' },
              { step: 3, title: 'Connect', desc: 'Communicate directly to agree on terms and start work.', icon: '🤝' },
              { step: 4, title: 'Payment & Rate', desc: 'Secure payment is released, and worker is rated for future jobs.', icon: '⭐' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative">
                  <motion.div
                    className="text-center"
                    whileHover={{ y: -10 }}
                  >
                    <motion.div
                      className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-4xl font-bold shadow-2xl"
                      animate={{
                        boxShadow: [
                          '0 20px 25px -5px rgba(16, 185, 129, 0.3)',
                          '0 25px 30px -5px rgba(16, 185, 129, 0.5)',
                          '0 20px 25px -5px rgba(16, 185, 129, 0.3)',
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      {item.icon}
                    </motion.div>
                    <div className="mb-3 text-5xl font-bold text-green-600 dark:text-green-400">
                      {item.step}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {item.desc}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}