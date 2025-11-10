
import React from 'react';
import { BENEFITS } from '../constants';

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">The Nova Advantage</h2>
          <p className="text-gray-400 mt-2">More than just a car, it's a new standard of driving.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {BENEFITS.map((benefit, index) => (
            <div key={index} className="bg-gray-900 p-8 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex justify-center items-center mb-4 h-12">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-400">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
