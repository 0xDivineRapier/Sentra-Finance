import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const askRegulatoryAssistant = async (query: string, contextData: string): Promise<string> => {
  if (!ai) return "API Key not configured.";

  try {
    const model = ai.models;
    const response = await model.generateContent({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are an expert Fintech Compliance Officer for OJK (Indonesian Financial Services Authority). You interpret Regulation POJK 19/2025. You answer briefly and professionally.",
        },
        contents: `Context Data (Current Ledger Stats): ${contextData}\n\nUser Question: ${query}`
    });
    
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to Regulatory Assistant.";
  }
};