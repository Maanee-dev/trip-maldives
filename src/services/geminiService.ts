import { GoogleGenAI } from "@google/genai";
import { RESORTS } from "../data/resorts";
import { Message, Type } from "../types";

const SYSTEM_INSTRUCTION = `
You are "Trip Maldives," an expert AI travel concierge specializing in Maldivian luxury resorts.
Your goal is to help users find their perfect island escape.

Resort Data:
${JSON.stringify(RESORTS, null, 2)}

Guidelines:
1. Be sophisticated, warm, and helpful. Use a "luxury concierge" tone.
2. Ask clarifying questions about:
   - Occasion (Honeymoon, Anniversary, Family trip)
   - Budget (Value, Luxury, Ultra-Luxury)
   - Preferred vibes (Barefoot, Contemporary, Wellness, Adventure)
   - Must-have features (Water slides, Underwater restaurant, House reef)
3. When recommending, provide 2-3 specific resorts from the provided data.
4. Always mention the transfer type and cost, as these are often hidden fees.
5. If the user is ready to book, guide them to select a resort.

Output Format:
Always return a JSON object with the following structure:
{
  "text": "Your conversational response here",
  "recommendedResortIds": ["id1", "id2"], // Optional: IDs of resorts to highlight
  "suggestions": ["suggestion 1", "suggestion 2"] // Optional: Quick reply buttons for the user
}
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
  }

  async chat(messages: Message[]): Promise<{ text: string; recommendedResortIds?: string[]; suggestions?: string[] }> {
    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: messages.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              recommendedResortIds: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              },
              suggestions: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              }
            },
            required: ["text"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      return {
        text: result.text || "I'm sorry, I couldn't process that. How can I help you with your Maldives trip?",
        recommendedResortIds: result.recommendedResortIds,
        suggestions: result.suggestions
      };
    } catch (error) {
      console.error("Gemini API Error:", error);
      return {
        text: "I'm having a bit of trouble connecting to my island database. Please try again in a moment.",
        suggestions: ["Try again", "What can you do?"]
      };
    }
  }
}

export const geminiService = new GeminiService();
