import React from 'react';

const Benefits = () => {
  const benefits = [
    {
      icon: "🚀",
      title: "Unified AI Experience",
      description: "Access ChatGPT, Claude, and Gemini from a single interface with intelligent routing based on your needs."
    },
    {
      icon: "💰",
      title: "Cost Optimization",
      description: "Smart cost management with automatic model selection to minimize expenses while maximizing performance."
    },
    {
      icon: "📊",
      title: "Comprehensive Analytics",
      description: "Detailed insights into usage patterns, costs, and performance metrics across all AI models."
    },
    {
      icon: "🔒",
      title: "Enterprise Security",
      description: "Bank-level security with end-to-end encryption and compliance with industry standards."
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Optimized performance with sub-second response times and intelligent caching mechanisms."
    },
    {
      icon: "🛠️",
      title: "Developer Friendly",
      description: "Simple API integration with comprehensive documentation and SDKs for all major platforms."
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-dark-800 dark:to-dark-900">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            Why Choose VexaCore?
          </h2>
          <p className="text-xl text-gray-700 dark:text-white max-w-3xl mx-auto">
            Experience the future of AI with our comprehensive platform that brings together the best of all worlds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 dark:from-dark-700 dark:to-dark-800 p-8 rounded-2xl border-2 border-gray-300 dark:border-white/10 hover:border-primary-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="text-4xl mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-100 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-8 rounded-2xl border border-white/20">
            <h3 className="text-2xl font-bold mb-4 text-white">
              Ready to Transform Your AI Experience?
            </h3>
            <p className="text-gray-100 mb-6 max-w-2xl mx-auto">
              Join thousands of developers and businesses who have already upgraded their AI workflow with VexaCore.
            </p>
            <button className="btn-primary text-lg px-8 py-3">
              Start Your Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits; 