import { GoogleGenAI } from "@google/genai";
import { ArtStyle } from "../types";

// Initialize the client with the API key from the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates an image based on a prompt and style using Gemini.
 */
export const generateImage = async (prompt: string, style: ArtStyle): Promise<string> => {
  try {
    const finalPrompt = style === ArtStyle.NONE 
      ? prompt 
      : `${prompt}, in ${style} style, high quality, detailed`;

    // Using gemini-2.5-flash-image as the default model for image generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: finalPrompt,
          },
        ],
      },
      config: {
        // Image generation doesn't typically need system instructions, but strict safety settings are default
        // We ensure we get an image by checking parts
      }
    });

    // Extract the image from the response
    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const parts = candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
           return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image generated.");

  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};