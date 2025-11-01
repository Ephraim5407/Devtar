
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <div className="text-lg font-semibold text-white mb-4 md:mb-0">
          <span className="text-cyan-400">E</span>phraimDev © 2024
        </div>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">Twitter</a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">GitHub</a>
          <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
