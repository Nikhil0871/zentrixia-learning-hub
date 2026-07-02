import React from 'react';
import { CheckCircle, Crown } from 'lucide-react';

const Premium = () => {
  const benefits = [
    "1-on-1 Mentorship Sessions",
    "Lifetime Access to Course Materials",
    "Priority Code Reviews",
    "Exclusive Community Access",
    "Job Placement Assistance",
    "Real-world Client Projects"
  ];

  return (
    <section id="premium" className="py-24 relative overflow-hidden bg-gray-900 text-white">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div data-aos="fade-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 mb-6">
              <Crown className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-medium tracking-wide">Zentrixia Pro</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Unlock Your Full <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">Potential</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-lg">
              Take your career to the next level with our premium programs. Designed for serious learners who want fast-tracked results and personalized guidance.
            </p>
            
            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-primary-400 shrink-0" />
                  <span className="text-gray-200">{benefit}</span>
                </li>
              ))}
            </ul>
            
            <button className="bg-gradient-to-r from-primary-500 to-purple-600 hover:from-primary-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
              Upgrade to Premium
            </button>
          </div>

          <div className="relative" data-aos="zoom-in" data-aos-delay="200">
            <div className="glass-card bg-white/10 dark:bg-white/10 border-white/20 p-8 rounded-3xl backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6">
                <span className="text-5xl font-extrabold">$299</span>
                <span className="text-gray-400">/year</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Pro Membership</h3>
              <p className="text-gray-400 mb-8">Billed annually. Cancel anytime.</p>
              
              <div className="bg-gray-800/50 rounded-2xl p-6 mb-8 border border-white/10">
                <p className="text-sm text-gray-300 italic mb-4">
                  "The premium tier was the best investment I made for my career. The mentorship alone is worth 10x the price."
                </p>
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?img=32" alt="User" className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="font-bold text-sm">Marcus Johnson</p>
                    <p className="text-xs text-gray-400">Senior Dev at Netflix</p>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-gray-400 text-center">
                Join 5,000+ Pro members today.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Premium;
