import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import TechSpecs from './components/TechSpecs';
import Benefits from './components/Benefits';
import ChatDemo from './components/ChatDemo';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-dark-900 dark:via-dark-800 dark:to-dark-700 text-gray-900 dark:text-white overflow-x-hidden transition-colors duration-300">
        <Header />
        <Hero />
        <Features />
        <TechSpecs />
        <Benefits />
        <ChatDemo />
        <Pricing />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App; 