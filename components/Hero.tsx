
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center py-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4">
          Experience the Future of UI
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
            Today
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-8">
          Aether introduces a new paradigm of user interaction with stunning 3D elements, fluid animations, and an unparalleled user experience.
        </p>
        <div className="flex justify-center items-center space-x-4">
          <a href="#cta" className="bg-white/10 backdrop-blur-md border border-cyan-400/50 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20">
            Launch Project
          </a>
          <a href="#features" className="bg-white/5 backdrop-blur-md border border-gray-600/50 hover:bg-white/10 hover:border-cyan-400/50 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:text-cyan-400">
            Learn More
          </a>
        </div>
        <div className="mt-20 relative w-64 h-64 mx-auto">
           <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full opacity-30 animate-pulse"></div>
           <div className="absolute inset-4 animate-spin-slow">
              <div className="w-full h-full border-2 border-cyan-400/50 rounded-full"></div>
           </div>
           <div className="absolute inset-8 animate-spin-slow-reverse">
              <div className="w-full h-full border-2 border-purple-500/50 rounded-full"></div>
           </div>
           <div className="absolute inset-12 flex items-center justify-center">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full shadow-2xl"></div>
           </div>
        </div>
        <style>
          {`
            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .animate-spin-slow {
              animation: spin-slow 15s linear infinite;
            }
            @keyframes spin-slow-reverse {
              from { transform: rotate(360deg); }
              to { transform: rotate(0deg); }
            }
            .animate-spin-slow-reverse {
              animation: spin-slow-reverse 12s linear infinite;
            }
          `}
        </style>
      </div>
    </section>
  );
};

export default Hero;
