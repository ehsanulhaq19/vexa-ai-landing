import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      features: [
        '20 Standard Messages',
        '5 Universal Premium Messages',
        'Basic Financial Tools',
        'Community Support',
        'Standard Model Access',
        'Basic Analytics'
      ],
      buttonText: 'Get Started Free',
      featured: false
    },
    {
      name: 'Lite',
      price: '$15',
      period: '/month',
      features: [
        '4,000 Standard Messages',
        '250 Universal Premium Messages',
        'Basic Financial Tools',
        'Email Support',
        'Standard Model Access',
        'Basic Analytics',
        'Chat History (30 days)'
      ],
      buttonText: 'Get Started',
      featured: false
    },
    {
      name: 'Core',
      price: '$29',
      period: '/month',
      features: [
        '6,000 Standard Messages',
        '400 Universal Premium Messages',
        'Advanced Financial Tools',
        'Priority Support',
        'Comparison Mode',
        'Smart Routing',
        'Advanced Analytics',
        'Chat History (90 days)'
      ],
      buttonText: 'Get Started',
      featured: true
    },
    {
      name: 'Power',
      price: '$49',
      period: '/month',
      features: [
        '10,000 Standard Messages',
        '600 Universal Premium Messages',
        'All Financial Tools',
        '24/7 Support',
        'Custom Integrations',
        'Team Collaboration',
        'API Access',
        'Unlimited Chat History'
      ],
      buttonText: 'Get Started',
      featured: false
    },
    {
      name: 'Power+',
      price: '$69',
      period: '/month',
      features: [
        '15,000 Standard Messages',
        '800 Universal Premium Messages',
        'Enterprise Features',
        'Dedicated Support',
        'Custom Model Training',
        'White-label Solutions',
        'Advanced Security',
        'Priority Model Access'
      ],
      buttonText: 'Get Started',
      featured: false
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      features: [
        'Unlimited Messages',
        'Custom AI Model Integration',
        'On-premise Deployment',
        'Dedicated Account Manager',
        'Custom Security Policies',
        'SLA Guarantees',
        'Training & Onboarding',
        'Custom Integrations'
      ],
      buttonText: 'Contact Sales',
      featured: false
    }
  ];

  useEffect(() => {
    gsap.fromTo('.pricing-card', {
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
    <section id="pricing" className="py-32 bg-gradient-to-br from-gray-50 to-white dark:from-dark-900 dark:to-dark-800">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 gradient-text">
          Choose Your Plan
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`pricing-card glass-effect rounded-3xl p-8 text-center card-hover min-h-[600px] flex flex-col justify-between ${
                plan.featured ? 'scale-105 border-primary-500' : ''
              }`}
            >
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
                  {plan.name}
                </h3>
                <div className="text-5xl font-extrabold mb-4 gradient-text">
                  {plan.price}
                  <span className="text-lg font-normal">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-gray-600 dark:text-gray-100 flex items-center">
                      <span className="text-primary-500 mr-3">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="btn-primary w-full">
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
        
        {/* Additional Pricing Information */}
        <div className="text-center mt-16 text-gray-600 dark:text-gray-100">
          <p className="text-lg">
            All plans include 24/7 support, API access, and comprehensive documentation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing; 