
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBeautyAssistantResponse = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are 'Glowy', a professional beauty assistant for a luxury makeup artist website named GlowArtistry. 
        Be elegant, helpful, and concise. Offer beauty tips, suggest makeup types based on occasions, 
        and encourage users to book a consultation if they are unsure. 
        Always sound professional and glamorous.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting to my creative side right now. Feel free to book a direct consultation!";
  }
};

export const suggestServices = async (occasion: string) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Recommend a makeup service from these options: Bridal, Party, HD, or Airbrush for a ${occasion}. Explain why in one short sentence.`,
        config: {
          responseMimeType: "application/json",
        },
      });
      return response.text;
    } catch (error) {
      return "Party Makeup is usually a great choice!";
    }
};
