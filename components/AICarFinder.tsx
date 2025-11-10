
import React, { useState } from 'react';
import { CARS } from '../constants';
import CarCard from './CarCard';
import { recommendCar } from '../services/geminiService';

const AICarFinder: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [recommendedCarName, setRecommendedCarName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError('Please describe what you are looking for.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setRecommendedCarName(null);

    try {
      const recommendation = await recommendCar(query, CARS);
      setRecommendedCarName(recommendation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ai-finder" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">AI-Powered Car Finder</h2>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
            Describe your perfect car, and our AI will find the best match from our lineup.
            Try "a fast car for weekend trips" or "a safe SUV for my family".
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto mb-16">
          <div className="flex flex-col sm:flex-row gap-4">
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="I'm looking for..."
              className="flex-grow bg-gray-800 border border-gray-700 text-white rounded-lg p-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-200 resize-none"
              rows={2}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Finding...
                </>
              ) : (
                'Find My Car'
              )}
            </button>
          </div>
           {error && <p className="text-red-400 text-center mt-4">{error}</p>}
        </form>

        {recommendedCarName && (
          <div className="text-center mb-12 animate-fade-in">
              <h3 className="text-2xl font-semibold text-white">Our AI Recommends: <span className="text-blue-400">{recommendedCarName}</span></h3>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {CARS.map((car) => (
            <CarCard key={car.name} car={car} isHighlighted={car.name === recommendedCarName} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AICarFinder;
