import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCards } from 'swiper/modules';
import { Quote } from 'lucide-react';
import { testimonials } from '../../utils/dummyData';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Don't just take our <span className="text-primary-500">word</span> for it
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
              Discover how Zentrixia has helped thousands of students achieve their career goals, land their dream jobs, and transform their lives through education.
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img key={i} className="w-12 h-12 rounded-full border-2 border-white dark:border-gray-900" src={`https://i.pravatar.cc/100?img=${i+40}`} alt={`Reviewer ${i}`} />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center text-yellow-500 mb-1">
                  {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
                </div>
                <p className="font-bold text-gray-900 dark:text-white">4.9/5 from 2,000+ reviews</p>
              </div>
            </div>
          </div>

          <div className="relative h-[400px]" data-aos="fade-left">
            <Swiper
              effect={'cards'}
              grabCursor={true}
              modules={[EffectCards, Autoplay, Pagination]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              className="w-full max-w-sm h-full"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
                  <div>
                    <Quote className="w-10 h-10 text-primary-500/20 mb-6" />
                    <p className="text-gray-700 dark:text-gray-300 text-lg italic leading-relaxed">
                      "{testimonial.content}"
                    </p>
                  </div>
                  <div className="flex items-center gap-4 mt-8">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                      <p className="text-xs text-primary-600 dark:text-primary-400 font-medium">{testimonial.role}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default Testimonials;
