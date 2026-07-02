import React, { useState, useMemo } from 'react';
import { Search, Filter, Star, Clock, BookOpen, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { courses, categories } from '../../utils/dummyData';

const CourseCard = ({ course }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden group">
        <img 
          src={course.image} 
          alt={course.title} 
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {course.isPremium && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            PREMIUM
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded text-primary-600 dark:text-primary-400">
          {course.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3 text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {course.level}</span>
          <span className="flex items-center gap-1 text-yellow-500 font-medium">
            <Star className="w-4 h-4 fill-current" /> {course.rating} ({course.reviews})
          </span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white line-clamp-2">{course.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-grow">By {course.instructor}</p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700 mt-auto">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">${course.price}</span>
          <button className="text-primary-600 dark:text-primary-400 font-semibold hover:text-primary-700 dark:hover:text-primary-300 transition-colors">
            Enroll Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Courses = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // popular, price-low, price-high

  const filteredAndSortedCourses = useMemo(() => {
    let result = courses;

    // Filter by category
    if (activeCategory !== 'All') {
      result = result.filter(course => course.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(course => 
        course.title.toLowerCase().includes(lowerQuery) || 
        course.instructor.toLowerCase().includes(lowerQuery)
      );
    }

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      // Default: popular (by reviews/rating)
      return b.reviews - a.reviews;
    });

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section id="courses" className="py-24 bg-gray-50 dark:bg-gray-900/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Our <span className="text-primary-500">Courses</span></h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Discover a wide range of premium courses designed to help you master the latest technologies and advance your career.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12" data-aos="fade-up" data-aos-delay="100">
          
          {/* Categories */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat 
                    ? 'bg-primary-500 text-white shadow-md' 
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex w-full lg:w-auto items-center gap-4">
            {/* Search */}
            <div className="relative flex-grow lg:flex-grow-0 lg:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors"
              />
            </div>
            
            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-lg appearance-none transition-colors"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        {filteredAndSortedCourses.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredAndSortedCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-20">
            <Filter className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No courses found</h3>
            <p className="text-gray-500 dark:text-gray-400">Try adjusting your search or filter criteria.</p>
            <button 
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-6 text-primary-500 font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
        
        <div className="text-center mt-12" data-aos="fade-up">
          <button className="btn-secondary">View All Courses</button>
        </div>
      </div>
    </section>
  );
};

export default Courses;
