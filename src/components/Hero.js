import React from 'react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Hero Content */}
      <div className="hero-content text-center max-w-6xl px-8 z-10 relative">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 gradient-text">
          Unify All AI Models<br />In One Platform
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-700 dark:text-white max-w-3xl mx-auto">
          Experience the future of AI with VexaCore - the ultimate multi-AI platform that unifies ChatGPT, Claude, and Gemini into a single, powerful interface. Smart routing, cost optimization, and comprehensive financial tools included.
        </p>
        <div className="hero-buttons flex gap-4 justify-center flex-wrap">
          <button className="btn-primary">
            Start Free Trial
          </button>
          <button className="btn-secondary">
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero; 