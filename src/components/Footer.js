import React from 'react';

const Footer = () => {
  return (
    <footer className="py-16 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-dark-800 dark:to-dark-900 border-t-2 border-gray-400 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-8 text-center">
        <h3 className="text-2xl font-bold mb-4 text-primary-500">
          VexaCore AI
        </h3>
        <p className="text-gray-700 dark:text-white mb-8 max-w-2xl mx-auto">
          The future of AI is unified. Experience the power of multiple AI models in one platform with smart routing, cost optimization, and comprehensive financial tools.
        </p>
        
        <div className="flex justify-center gap-6 mb-8">
          <a href="https://twitter.com/vexacore" target="_blank" rel="noopener noreferrer" className="text-primary-500 text-2xl transition-all duration-300 hover:text-secondary-500 hover:transform hover:-translate-y-1">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="https://linkedin.com/company/vexacore" target="_blank" rel="noopener noreferrer" className="text-primary-500 text-2xl transition-all duration-300 hover:text-secondary-500 hover:transform hover:-translate-y-1">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://github.com/vexacore" target="_blank" rel="noopener noreferrer" className="text-primary-500 text-2xl transition-all duration-300 hover:text-secondary-500 hover:transform hover:-translate-y-1">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://discord.gg/vexacore" target="_blank" rel="noopener noreferrer" className="text-primary-500 text-2xl transition-all duration-300 hover:text-secondary-500 hover:transform hover:-translate-y-1">
            <i className="fab fa-discord"></i>
          </a>
        </div>
        
        <div className="text-gray-500 dark:text-gray-200 text-sm">
          © 2024 VexaCore AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer; 