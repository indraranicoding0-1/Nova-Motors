
import React, { useState, useEffect } from 'react';
import type { Car } from '../types';
import { generateCarImage } from '../services/geminiService';

interface CarCardProps {
  car: Car;
  isHighlighted?: boolean;
}

const CarCard: React.FC<CarCardProps> = ({ car, isHighlighted = false }) => {
  const [imageUrl, setImageUrl] = useState<string>(car.image);
  const [isGenerating, setIsGenerating] = useState<boolean>(true);
  const [generationError, setGenerationError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const generateAndSetImage = async () => {
      try {
        setGenerationError(null);
        setIsGenerating(true);
        const generatedUrl = await generateCarImage(car);
        if (!isCancelled) {
          setImageUrl(generatedUrl);
        }
      } catch (error) {
        console.error(`Failed to generate image for ${car.name}:`, error);
        if (!isCancelled) {
          setGenerationError('Image could not be generated.');
        }
      } finally {
        if (!isCancelled) {
          setIsGenerating(false);
        }
      }
    };

    generateAndSetImage();

    return () => {
      isCancelled = true;
    };
  }, [car]);

  return (
    <div className={`
      bg-gray-800 rounded-lg overflow-hidden shadow-lg 
      transform hover:-translate-y-2 transition-all duration-300 group
      ${isHighlighted ? 'ring-4 ring-blue-500 ring-offset-4 ring-offset-gray-900' : ''}
    `}>
      <div className="w-full h-56 bg-gray-700 relative">
        {isGenerating ? (
          <div className="w-full h-full bg-gray-600 flex items-center justify-center">
            <div className="text-center">
              <svg className="animate-spin h-8 w-8 text-white mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="text-white mt-2 text-sm">Generating Image...</p>
            </div>
          </div>
        ) : (
          <>
            <img src={imageUrl} alt={car.name} className="w-full h-full object-cover" />
            {generationError && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                <p className="text-red-400 text-sm p-4 text-center">{generationError}</p>
              </div>
            )}
          </>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{car.name}</h3>
        <p className="text-3xl font-light text-blue-400 mb-4">{car.price}</p>
        <div className="grid grid-cols-3 gap-4 text-center border-t border-gray-700 pt-4">
          <div>
            <p className="text-sm text-gray-400">Engine</p>
            <p className="text-white font-semibold">{car.specs.engine}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Horsepower</p>
            <p className="text-white font-semibold">{car.specs.hp}</p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Range</p>
            <p className="text-white font-semibold">{car.specs.mpg}</p>
          </div>
        </div>
        <button className="mt-6 w-full bg-gray-700 text-white font-semibold py-3 rounded-lg 
          group-hover:bg-blue-500 transition-all duration-300">
          View Details
        </button>
      </div>
    </div>
  );
};

export default CarCard;
