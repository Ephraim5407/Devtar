import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4">
      <nav className="container mx-auto px-0">
        <div className={`flex items-center justify-between bg-white/10 backdrop-blur-2xl rounded-full py-2 px-6 border border-white/20 shadow-lg transition-shadow duration-300 ${isScrolled ? 'shadow-cyan-400/20' : 'shadow-transparent'}`}>
          <div className="text-2xl font-bold tracking-wider text-white">
            <span className="text-cyan-400">E</span>phraimDev
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Features</a>
            <a href="#testimonials" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Testimonials</a>
            <a href="#" className="text-gray-300 hover:text-cyan-400 transition-colors duration-300">Pricing</a>
          </div>
          <a href="#cta" className="hidden md:block bg-white/10 backdrop-blur-md border border-cyan-400/50 hover:bg-white/20 text-white font-bold py-2 px-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20">
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;