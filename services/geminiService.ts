import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from '../constants';
import { RecommendationResponse } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getScentRecommendation = async (userStory: string): Promise<RecommendationResponse | null> => {
  try {
    const productContext = PRODUCTS.map(p => ({
      id: p.id,
      name: p.name,
      notes: p.notes,
      tagline: p.tagline
    }));

    const prompt = `
      You are a master perfumer and storyteller. A user has shared a memory, mood, or feeling: "${userStory}".
      
      Here are my available perfumes:
      ${JSON.stringify(productContext)}
      
      Your task:
      1. Select the SINGLE best matching perfume from the list based on the user's input.
      2. Write a short, poetic, and evocative story (max 60 words) that connects their specific memory/mood to the chosen scent. The story should feel personal and magical.
      
      Return the result as a JSON object.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedProductId: { type: Type.STRING },
            story: { type: Type.STRING }
          },
          required: ["recommendedProductId", "story"]
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return null;

    return JSON.parse(jsonText) as RecommendationResponse;

  } catch (error) {
    console.error("Error getting scent recommendation:", error);
    return null;
  }
};