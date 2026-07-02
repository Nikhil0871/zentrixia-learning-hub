import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const JoinForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="join" className="py-24 relative overflow-hidden bg-primary-50 dark:bg-primary-900/10 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-5">
            
            <div className="md:col-span-2 bg-primary-600 p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-4">Start Your Journey Today</h3>
                <p className="text-primary-100 text-sm leading-relaxed mb-8">
                  Join our community of ambitious learners and take the first step towards your dream career in tech.
                </p>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-300 shrink-0" />
                    <span>Instant access to all basic courses</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-300 shrink-0" />
                    <span>Join the student community</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-300 shrink-0" />
                    <span>Weekly newsletter updates</span>
                  </li>
                </ul>
              </div>
              <div className="mt-12 opacity-50 text-sm">
                * No credit card required for basic signup.
              </div>
            </div>
            
            <div className="md:col-span-3 p-10 lg:p-12">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome Aboard!</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Check your email to verify your account and get started.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Area of Interest</label>
                    <select 
                      id="interest"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors appearance-none"
                    >
                      <option>Web Development</option>
                      <option>UI/UX Design</option>
                      <option>Data Science</option>
                      <option>Mobile Development</option>
                    </select>
                  </div>
                  
                  <button type="submit" className="btn-primary w-full py-4 flex items-center justify-center gap-2 mt-4">
                    Create Free Account <Send className="w-4 h-4" />
                  </button>
                  
                  <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-6">
                    By joining, you agree to our Terms of Service and Privacy Policy.
                  </p>
                </form>
              )}
            </div>
            
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default JoinForm;
