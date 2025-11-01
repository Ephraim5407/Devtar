
import React, { useState, useEffect, useRef } from 'react';
import FeatureCard from './FeatureCard';
import { CodeIcon, CloudIcon, ShieldIcon } from './icons/FeatureIcons';

const useOnScreen = <T extends Element>(options: IntersectionObserverInit) => {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]);

  return [ref, isVisible] as const;
};


const Features: React.FC = () => {
  // FIX: Specify the element type for the useOnScreen hook to match the div element it's attached to.
  const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });

  const featuresData = [
    {
      icon: <CodeIcon />,
      title: 'Interactive Components',
      description: 'Engage users with components that react to their every move, creating a tangible and memorable experience.',
    },
    {
      icon: <CloudIcon />,
      title: 'Cloud-Powered Performance',
      description: 'Leverage our global infrastructure for lightning-fast load times and seamless scalability, no matter the demand.',
    },
    {
      icon: <ShieldIcon />,
      title: 'Fortress-Grade Security',
      description: 'Built from the ground up with security in mind, ensuring your data and your users are always protected.',
    },
  ];

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            A New Dimension of Design
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Our features are not just functional; they are designed to be part of a cohesive and immersive digital world.
          </p>
        </div>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <FeatureCard 
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;