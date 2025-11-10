
import { GoogleGenAI } from "@google/genai";
import type { Car } from '../types';

export const recommendCar = async (userInput: string, carList: Car[]): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const carNames = carList.map(car => car.name).join(', ');

    const prompt = `
      You are an expert car salesman for a brand called Nova Motors. Your goal is to recommend the best car from a provided list based on the user's request.
      Analyze the user's needs for features, lifestyle, and priorities (e.g., family, performance, budget, commuting).
      
      User's request: "${userInput}"

      Available car models: ${carNames}

      Based on the user's request, which single car model from the list is the absolute best fit?
      Respond with ONLY the name of the car model and nothing else. For example: Nova Pulsar
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const recommendedCarName = response.text.trim();
    
    // Validate that the model's response is one of the available cars
    if (carList.some(car => car.name === recommendedCarName)) {
        return recommendedCarName;
    } else {
        // Fallback or error handling if the model hallucinates a car name
        console.warn(`Gemini recommended a car not in the list: ${recommendedCarName}. Returning first car as fallback.`);
        return carList[0].name;
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get car recommendation. Please try again.");
  }
};


const getCarPrompt = (car: Car): string => {
  const basePrompt = `Photorealistic studio shot of a futuristic electric car, the '${car.name}'. Clean, minimalist background, cinematic lighting, 8k resolution, commercial photography style.`;
  
  let specificDetails = '';
  switch (car.name) {
    case 'Nova Pulsar':
      specificDetails = 'A sleek and powerful luxury sedan, metallic silver paint, dynamic and elegant lines.';
      break;
    case 'Nova Equinox':
      specificDetails = 'A friendly and modern compact SUV, pearl white paint, perfect for a family, spacious interior visible.';
      break;
    case 'Nova Apex':
      specificDetails = 'A high-performance hypercar, matte black finish with carbon fiber accents, aggressive aerodynamics, low profile.';
      break;
    case 'Nova Terra':
      specificDetails = 'A rugged and adventurous all-terrain SUV, deep forest green color, large off-road tires, ready for exploration.';
      break;
    case 'Nova Comet':
      specificDetails = 'A stylish and efficient city car, vibrant electric blue paint, compact and nimble design.';
      break;
    case 'Nova Orion':
      specificDetails = 'A sophisticated and powerful grand tourer coupe, deep crimson red paint, muscular and refined.';
      break;
    default:
      specificDetails = 'A beautifully designed modern vehicle.';
  }
  
  return `${specificDetails} ${basePrompt}`;
}

export const generateCarImage = async (car: Car): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = getCarPrompt(car);
    
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '4:3',
        },
    });

    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;

  } catch (error) {
    console.error(`Error generating image for ${car.name}:`, error);
    throw new Error(`Failed to generate image for ${car.name}.`);
  }
};
