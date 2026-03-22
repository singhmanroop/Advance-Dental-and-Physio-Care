import { GoogleGenAI } from "@google/genai";

async function findClinicImages() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-preview",
    contents: "Find official image URLs for 'Advance Dental and Physio Care Bangalore' from their Google Maps profile or website. I need images of the clinic interior, dental setup, and physiotherapy area.",
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  console.log(response.text);
  console.log(JSON.stringify(response.candidates?.[0]?.groundingMetadata?.groundingChunks, null, 2));
}

findClinicImages();
