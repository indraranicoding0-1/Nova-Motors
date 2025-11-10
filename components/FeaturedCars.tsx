
import React from 'react';
import { CARS } from '../constants';
import CarCard from './CarCard';

const FeaturedCars: React.FC = () => {
  return (
    <section id="featured" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Our Featured Lineup</h2>
          <p className="text-gray-400 mt-2">Engineered for excellence, designed for the bold.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {CARS.slice(0, 3).map((car) => (
            <CarCard key={car.name} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;
