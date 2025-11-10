
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center bg-black">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')" }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
      <div className="relative z-10 p-6">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4 tracking-wide">
          Drive the Future. Today.
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          Discover the pinnacle of automotive innovation with Nova Motors. Unparalleled performance, breathtaking design, and intelligent technology await.
        </p>
        <a 
          href="#featured" 
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 inline-block shadow-lg shadow-blue-500/30"
        >
          Explore Models
        </a>
      </div>
    </section>
  );
};

export default Hero;
