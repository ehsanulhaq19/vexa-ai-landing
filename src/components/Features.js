import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const features = [
    {
      icon: 'fas fa-brain',
      title: 'Multi-AI Integration',
      description: 'Unify ChatGPT GPT-4o, Claude Sonnet 4, and Gemini Pro in one seamless interface. Switch between models effortlessly with intelligent model selection based on query complexity and cost optimization.'
    },
    {
      icon: 'fas fa-route',
      title: 'Smart Routing Engine',
      description: 'Intelligent query routing to optimize costs. Simple queries automatically route to lower-cost models while complex tasks use premium models. Save up to 60% on AI costs.'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Financial Tools Suite',
      description: 'Comprehensive suite including DCA Calculator, Stock Price Alerts, ETF Explorer, and Daily Market Recap. Real-time financial data and AI-powered investment insights.'
    },
    {
      icon: 'fas fa-balance-scale',
      title: 'Comparison Mode',
      description: 'Compare responses from different AI models side-by-side to get the best insights for your needs. See how ChatGPT, Claude, and Gemini approach the same problem.'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Content Moderation',
      description: 'Advanced content screening to ensure safe and appropriate interactions across all AI models. Automatic filtering of violent or sexual content with customizable moderation rules.'
    },
    {
      icon: 'fas fa-history',
      title: 'Context Awareness',
      description: 'Smart chat history storage and retrieval for seamless, contextual conversations. Never lose context when switching between AI models or sessions.'
    }
  ];

  useEffect(() => {
    gsap.fromTo('.feature-card', {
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
    <section id="features" className="py-32 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-dark-800 dark:to-dark-700">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 gradient-text">
          Powerful Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card glass-effect rounded-3xl p-8 text-center card-hover"
            >
              <div className="text-5xl mb-6 gradient-text">
                <i className={feature.icon}></i>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-100 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features; 