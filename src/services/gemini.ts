import { GoogleGenAI, Type } from "@google/genai";
import { Language, MarketInsight, CropDiagnosis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export class GeminiService {
  static async negotiateMarket(query: string, language: Language): Promise<MarketInsight> {
    const prompt = `
      You are Soko Mind, a Kenyan market expert AI. 
      Act as a negotiator for a small-scale farmer. 
      Query: "${query}"
      Language: ${language}
      
      Analyze current Kenyan market trends (real or realistic simulation).
      Provide a response with:
      - crop: name of the crop
      - bestSellingDay: the best day of the week to sell
      - fairPriceRange: { min, max } in KES
      - demandTrend: increasing, stable, or decreasing
      - confidenceScore: 0 to 100
      - negotiationScript: a few lines the farmer can say to a buyer in ${language}
      - advice: summary of why this is the best decision
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            crop: { type: Type.STRING },
            bestSellingDay: { type: Type.STRING },
            fairPriceRange: {
              type: Type.OBJECT,
              properties: {
                min: { type: Type.NUMBER },
                max: { type: Type.NUMBER }
              },
              required: ["min", "max"]
            },
            demandTrend: { type: Type.STRING, enum: ["increasing", "stable", "decreasing"] },
            confidenceScore: { type: Type.NUMBER },
            negotiationScript: { type: Type.STRING },
            advice: { type: Type.STRING }
          },
          required: ["crop", "bestSellingDay", "fairPriceRange", "demandTrend", "confidenceScore", "negotiationScript", "advice"]
        }
      }
    });

    try {
      return JSON.parse(response.text || "{}") as MarketInsight;
    } catch (e) {
      console.error("Failed to parse market insight", e);
      throw e;
    }
  }

  static async diagnoseCrop(base64Image: string): Promise<CropDiagnosis> {
    const prompt = `
      You are a Smart Vision Crop Doctor for East African agriculture.
      Analyze this crop image and provide:
      - condition: Name of the disease or pest (or "Healthy")
      - severity: low, medium, high, or critical
      - treatment: Recommended action (localized to Kenyan context)
      - description: Brief explanation of what you see
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            condition: { type: Type.STRING },
            severity: { type: Type.STRING, enum: ["low", "medium", "high", "critical"] },
            treatment: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["condition", "severity", "treatment", "description"]
        }
      }
    });

    try {
      return JSON.parse(response.text || "{}") as CropDiagnosis;
    } catch (e) {
      console.error("Failed to parse crop diagnosis", e);
      throw e;
    }
  }

  static async simulateNegotiation(message: string, history: any[], language: Language) {
    const systemInstruction = `
      You are role-playing as a tough but fair produce middleman in a Kenyan market.
      The user is a farmer trying to sell their crops.
      Respond in ${language}. Use Kenyan market slang where appropriate (especially if language is Sheng).
      Challenge the farmer on quality, current oversupply, or transport costs, but be open to a good deal.
      Keep it short and conversational.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [...history, { role: "user", parts: [{ text: message }] }],
      config: {
        systemInstruction
      }
    });

    return response.text;
  }
}
