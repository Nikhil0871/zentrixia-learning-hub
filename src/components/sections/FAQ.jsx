import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Do I need prior coding experience?",
    answer: "Not necessarily! While some of our advanced courses require prior knowledge, we offer a wide range of beginner-friendly paths designed to take you from zero to job-ready."
  },
  {
    question: "How does the mentorship program work?",
    answer: "As a Premium member, you'll be matched with an industry expert based on your career goals. You'll have bi-weekly 1-on-1 video calls, unlimited chat support, and priority code reviews."
  },
  {
    question: "Are the certificates recognized by employers?",
    answer: "Yes! Our curriculum is built in partnership with top tech companies, and our certificates are widely recognized as proof of practical, industry-standard skills."
  },
  {
    question: "What is your refund policy?",
    answer: "We offer a 14-day money-back guarantee for all our courses and memberships. If you're not satisfied, simply reach out to our support team for a full refund."
  },
  {
    question: "How long do I have access to the courses?",
    answer: "Once you purchase a course, you have lifetime access to the materials, including all future updates. Premium members have access to the entire catalog as long as their subscription is active."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="py-24 bg-white dark:bg-background-dark transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked <span className="text-primary-500">Questions</span></h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Everything you need to know about Zentrixia.
          </p>
        </div>

        <div className="space-y-4" data-aos="fade-up" data-aos-delay="100">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-colors duration-300 ${activeIndex === index ? 'bg-primary-50/50 dark:bg-gray-800/50' : 'bg-white dark:bg-gray-900'}`}
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900 dark:text-white">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-primary-500 transition-transform duration-300 ${activeIndex === index ? 'transform rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 text-gray-600 dark:text-gray-400" data-aos="fade-up">
          Still have questions? <a href="#" className="text-primary-500 font-medium hover:underline">Contact our support team</a>
        </div>
        
      </div>
    </section>
  );
};

export default FAQ;
