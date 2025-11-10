
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white tracking-wider">
          NOVA<span className="text-blue-400">MOTORS</span>
        </h1>
        <nav className="hidden md:flex space-x-8">
          <a href="#featured" className="text-gray-300 hover:text-white transition-colors duration-200">Featured</a>
          <a href="#ai-finder" className="text-gray-300 hover:text-white transition-colors duration-200">AI Finder</a>
          <a href="#why-us" className="text-gray-300 hover:text-white transition-colors duration-200">Why Us</a>
          <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors duration-200">Testimonials</a>
        </nav>
        <button className="hidden md:block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105">
          Contact Us
        </button>
      </div>
    </header>
  );
};

export default Header;
