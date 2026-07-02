import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Code, Briefcase, MessageCircle } from 'lucide-react';
import { instructors } from '../../utils/dummyData';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Instructors = () => {
  return (
    <section id="instructors" className="py-24 bg-white dark:bg-background-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Learn from the <span className="text-primary-500">Best</span></h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Our instructors are industry veterans working at leading tech companies. They bring real-world experience directly to your screen.
          </p>
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-12"
          >
            {instructors.map((instructor) => (
              <SwiperSlide key={instructor.id}>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group">
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={instructor.image} 
                      alt={instructor.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary-500 transition-colors">
                        <MessageCircle className="w-5 h-5" />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary-500 transition-colors">
                        <Briefcase className="w-5 h-5" />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white hover:bg-primary-500 transition-colors">
                        <Code className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{instructor.name}</h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium text-sm">{instructor.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        
      </div>
    </section>
  );
};

export default Instructors;
