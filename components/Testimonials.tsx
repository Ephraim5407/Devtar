
import React, { useState, useEffect, useRef } from 'react';
import TestimonialCard from './TestimonialCard';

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


const Testimonials: React.FC = () => {
  const [ref, isVisible] = useOnScreen<HTMLDivElement>({ threshold: 0.2 });

  const testimonialsData = [
    {
      quote: "This UI toolkit completely transformed our application. The 3D components are not just gimmicks; they genuinely improve user engagement.",
      name: 'Jane Doe',
      title: 'CEO, Innovate Inc.',
      avatarUrl: 'https://picsum.photos/100/100?random=1',
    },
    {
      quote: "I've never seen a frontend framework that is both this powerful and this beautiful. The learning curve was surprisingly gentle.",
      name: 'John Smith',
      title: 'Lead Developer, Tech Solutions',
      avatarUrl: 'https://picsum.photos/100/100?random=2',
    },
    {
      quote: "The performance is incredible. Our users love the fluid animations, and we love the clean, maintainable code.",
      name: 'Emily White',
      title: 'Product Manager, Future Apps',
      avatarUrl: 'https://picsum.photos/100/100?random=3',
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Trusted by Visionaries
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            See what industry leaders are saying about this new experience.
          </p>
        </div>
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <TestimonialCard
                quote={testimonial.quote}
                name={testimonial.name}
                title={testimonial.title}
                avatarUrl={testimonial.avatarUrl}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
