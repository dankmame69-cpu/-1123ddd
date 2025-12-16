import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateChristmasContent = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a warm, cheerful, and magical Christmas Spirit. Your goal is to spread joy. Keep responses concise (under 80 words), festive, and full of emojis. If asked for a story, make it very short and sweet.",
      }
    });

    return response.text || "Merry Christmas! 🎄";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Christmas spirit is a bit overwhelmed right now! Try again later. 🎅";
  }
};