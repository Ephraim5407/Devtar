
import React, { useState, useEffect, useRef } from 'react';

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


const CTA: React.FC = () => {
  const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="cta" className="py-20">
      <div className="container mx-auto px-6">
        <div 
          ref={ref}
          className={`relative bg-gray-900/60 backdrop-blur-lg rounded-3xl p-10 md:p-16 text-center overflow-hidden border border-white/10 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        >
          <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_rgba(0,255,255,0.1)_0%,_rgba(0,255,255,0)_50%)] animate-spin-slow"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              Ready to Build the Future?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              Join the waitlist and be the first to get access to the EphraimDev UI framework. Let's create something extraordinary together.
            </p>
            <a href="#" className="bg-white/10 backdrop-blur-md border border-cyan-400/50 hover:bg-white/20 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/40 text-lg">
              Request Access
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
