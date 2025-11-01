
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="bg-[#0a0a0a] text-gray-200 min-h-screen overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div 
          className="absolute top-[-20%] left-[20%] w-[800px] h-[800px] bg-purple-600/20 rounded-full filter blur-3xl animate-blob transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        ></div>
        <div 
          className="absolute top-[10%] right-[10%] w-[700px] h-[700px] bg-cyan-500/20 rounded-full filter blur-3xl animate-blob animation-delay-2000 transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.2}px)` }}
        ></div>
        <div 
          className="absolute bottom-[-10%] left-[5%] w-[600px] h-[600px] bg-pink-500/20 rounded-full filter blur-3xl animate-blob animation-delay-4000 transition-transform duration-500 ease-out"
          style={{ transform: `translateY(${scrollY * 0.6}px)` }}
        ></div>
      </div>
      
      <style>
        {`
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-blob {
            animation: blob 7s infinite;
          }
          .animation-delay-2000 {
            animation-delay: -2s;
          }
          .animation-delay-4000 {
            animation-delay: -4s;
          }
        `}
      </style>

      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Features />
          <Testimonials />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
