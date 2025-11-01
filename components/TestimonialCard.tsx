
import React from 'react';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
  avatarUrl: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, title, avatarUrl }) => {
  return (
    <div className="bg-gray-900/50 backdrop-blur-lg p-8 rounded-2xl border border-white/10 relative h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10 flex-grow">
        <svg className="w-10 h-10 text-cyan-500 mb-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.42 2.83c.42-.42 1.05-.42 1.47 0l4.24 4.24c.42.42.42 1.05 0 1.47l-4.24 4.24c-.42.42-1.05.42-1.47 0l-4.24-4.24c-.42-.42-.42-1.05 0-1.47l4.24-4.24zm-8.48 0c.42-.42 1.05-.42 1.47 0l4.24 4.24c.42.42.42 1.05 0 1.47l-4.24 4.24c-.42.42-1.05.42-1.47 0L.47 8.53c-.42-.42-.42-1.05 0-1.47L1.94 2.83z"/>
        </svg>
        <p className="text-gray-300 italic">"{quote}"</p>
      </div>
      <div className="mt-6 flex items-center relative z-10">
        <img className="w-12 h-12 rounded-full mr-4 border-2 border-cyan-500/50" src={avatarUrl} alt={name} />
        <div>
          <p className="font-bold text-white">{name}</p>
          <p className="text-sm text-gray-400">{title}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
