
import { GoogleGenAI } from "@google/genai";
import { Lock } from "../types";

export const getGeminiHint = async (locks: Lock[]): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const remainingLocks = locks.filter(l => l.status === 'LOCKED');
    
    if (remainingLocks.length === 0) return "The vault is already open. What more do you seek?";

    const prompt = `You are the mysterious AI security overseer of 'Vault 7-X'. 
    The player is trying to break in and has ${remainingLocks.length} locks remaining.
    The locks are: ${remainingLocks.map(l => l.title + " (Type: " + l.type + ")").join(", ")}.
    
    Provide a cryptic, atmospheric, and helpful hint for ONE of the remaining locks. 
    Keep it short (under 30 words), immersive, and cyber-noir themed.
    Do not directly name the solution, just nudge them.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Connection flickering... try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error: Deep-layer protocols are currently unresponsive. Trust your instincts.";
  }
};

export const solveAIRiddle = async (userInput: string): Promise<boolean> => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `The user is trying to bypass an AI security lock. 
      The riddle is: "I am a language without words, a brain without blood, and a creator without a soul. What am I?"
      
      User input: "${userInput}"
      
      If the user's input is "AI", "Artificial Intelligence", "A computer", "The Machine", or similar variations, return only the word "CORRECT". 
      Otherwise, return "INCORRECT".`;
  
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
  
      return response.text.includes("CORRECT");
    } catch (e) {
      // Fallback local logic
      const valid = ['ai', 'artificial intelligence', 'machine', 'code'].some(v => userInput.toLowerCase().includes(v));
      return valid;
    }
}
