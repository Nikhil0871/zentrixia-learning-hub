import React, { useEffect, useState, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Courses from './components/sections/Courses';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Lazy load sections for better performance
const About = React.lazy(() => import('./components/sections/About'));
const Premium = React.lazy(() => import('./components/sections/Premium'));
const Instructors = React.lazy(() => import('./components/sections/Instructors'));
const Testimonials = React.lazy(() => import('./components/sections/Testimonials'));
const FAQ = React.lazy(() => import('./components/sections/FAQ'));
const JoinForm = React.lazy(() => import('./components/sections/JoinForm'));

const LoadingFallback = () => (
  <div className="w-full h-40 flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
  </div>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Initialize AOS animation library
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out',
    });

    // Simulate initial loading screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // Scroll progress handler
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex flex-col items-center justify-center transition-colors duration-300">
        <div className="w-16 h-16 relative">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-gray-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
        </div>
        <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white animate-pulse">Zentrixia</h2>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="relative min-h-screen flex flex-col">
        {/* Scroll Progress Bar */}
        <div 
          className="fixed top-0 left-0 h-1 bg-primary-500 z-[60] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})`, width: '100%' }}
        />
        
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          
          <Suspense fallback={<LoadingFallback />}>
            <About />
          </Suspense>
          
          <Courses />
          
          <Suspense fallback={<LoadingFallback />}>
            <Premium />
            <Instructors />
            <Testimonials />
            <FAQ />
            <JoinForm />
          </Suspense>
        </main>

        <Footer />

        {/* Back to top button */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-8 right-8 p-3 rounded-full bg-primary-500 text-white shadow-lg hover:bg-primary-600 transition-all duration-300 z-40 ${scrollProgress > 0.1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"></path></svg>
        </button>
      </div>
    </ThemeProvider>
  );
}

export default App;
