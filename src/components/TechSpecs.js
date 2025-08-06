import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TechSpecs = () => {
  const specs = [
    {
      title: 'Backend Architecture',
      items: [
        'FastAPI (Python) - High-performance async framework',
        'PostgreSQL - Robust relational database',
        'Redis - High-speed caching layer',
        'Docker - Containerized deployment',
        'Stripe API - Secure payment processing'
      ]
    },
    {
      title: 'AI Models Supported',
      items: [
        'OpenAI GPT-4o - Latest language model',
        'Anthropic Claude Sonnet 4 - Advanced reasoning',
        'Google Gemini Pro - Multimodal capabilities',
        'Custom model routing algorithms',
        'Real-time model performance monitoring'
      ]
    },
    {
      title: 'Security & Compliance',
      items: [
        'End-to-end encryption',
        'GDPR compliance',
        'SOC 2 Type II certified',
        'Regular security audits',
        'Data retention policies'
      ]
    },
    {
      title: 'Performance Metrics',
      items: [
        '99.9% uptime SLA',
        '< 200ms response time',
        'Auto-scaling infrastructure',
        'Global CDN distribution',
        'Real-time monitoring & alerts'
      ]
    }
  ];

  useEffect(() => {
    gsap.fromTo('.tech-card', {
      y: 100,
      opacity: 0,
    }, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }, []);

  return (
    <section id="tech" className="py-32 bg-gradient-to-br from-white to-gray-50 dark:from-dark-700 dark:to-dark-900">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 gradient-text">
          Technical Specifications
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {specs.map((spec, index) => (
            <div 
              key={index}
              className="spec-card glass-effect rounded-3xl p-8"
            >
              <h4 className="text-xl font-semibold mb-6 text-primary-500">
                {spec.title}
              </h4>
              <ul className="space-y-3">
                {spec.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="text-gray-700 dark:text-gray-100 flex items-start">
                    <span className="text-primary-500 font-bold mr-3 mt-1">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechSpecs; 