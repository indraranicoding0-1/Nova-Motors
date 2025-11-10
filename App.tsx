
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedCars from './components/FeaturedCars';
import AICarFinder from './components/AICarFinder';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white">
      <Header />
      <main>
        <Hero />
        <FeaturedCars />
        <WhyChooseUs />
        <AICarFinder />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
