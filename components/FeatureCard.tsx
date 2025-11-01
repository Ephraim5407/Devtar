
import React, { useState, useRef } from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [glowStyle, setGlowStyle] = useState({ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1), transparent)' });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const mouseX = x - rect.width / 2;
    const mouseY = y - rect.height / 2;

    const rotateY = (mouseX / (rect.width / 2)) * 15;
    const rotateX = -(mouseY / (rect.height / 2)) * 15;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`);
    setGlowStyle({ background: `radial-gradient(circle at ${x}px ${y}px, rgba(107, 227, 255, 0.15), transparent)` });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowStyle({ background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0), transparent)' });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-[#111111]/50 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl h-full transform-style-preserve-3d transition-transform duration-200 ease-out"
      style={{ transform: transform }}
    >
      <div className="absolute inset-0 rounded-3xl transition-all duration-300 pointer-events-none" style={glowStyle}></div>
      <div className="relative z-10">
        <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
