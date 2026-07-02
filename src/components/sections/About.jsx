import React from 'react';
import { Target, Users, Zap, Award } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Target className="w-6 h-6 text-primary-500" />,
      title: "Industry-Aligned Curriculum",
      description: "Our courses are designed in collaboration with top tech companies to ensure you learn what matters."
    },
    {
      icon: <Users className="w-6 h-6 text-primary-500" />,
      title: "Expert Mentorship",
      description: "Learn directly from senior engineers and designers working at top tier tech companies."
    },
    {
      icon: <Zap className="w-6 h-6 text-primary-500" />,
      title: "Hands-on Projects",
      description: "Build a professional portfolio with real-world projects that stand out to employers."
    },
    {
      icon: <Award className="w-6 h-6 text-primary-500" />,
      title: "Recognized Certification",
      description: "Earn certificates that are recognized and valued by employers across the globe."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-background-dark overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Transforming <span className="text-primary-500">Education</span> for the Modern World
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
              Zentrixia was founded on a simple principle: tech education should be accessible, practical, and aligned with industry needs. We bridge the gap between traditional education and what top employers actually look for.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="bg-primary-50 dark:bg-gray-800 p-3 rounded-lg shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative" data-aos="fade-left">
            <div className="absolute inset-0 bg-primary-500 rounded-3xl transform translate-x-4 translate-y-4 opacity-20 dark:opacity-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800" 
              alt="About Zentrixia" 
              className="relative rounded-3xl shadow-xl w-full h-auto object-cover z-10"
              loading="lazy"
            />
            
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 glass-card p-6 z-20 w-48 hidden md:block">
              <div className="text-center">
                <p className="text-4xl font-extrabold text-primary-500 mb-1">50+</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Hiring Partners</p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
