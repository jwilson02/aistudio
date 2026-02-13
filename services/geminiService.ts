
import { GoogleGenAI } from "@google/genai";
import type { GeneratedAssets } from '../types';

const API_KEY = process.env.API_KEY;
// Use mock if API_KEY is not set or if specifically requested via env var
const USE_MOCK = !API_KEY || (import.meta.env && import.meta.env.VITE_USE_MOCK === 'true');

let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else if (!USE_MOCK) {
  // Only throw if not using mock and no API key is present
  throw new Error("API_KEY environment variable not set");
}

const fileToGenerativePart = (base64: string, mimeType: string) => {
  return {
    inlineData: {
      data: base64,
      mimeType
    },
  };
};

export const getObjectDescription = async (
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  if (USE_MOCK) {
    console.log("Using Mock Service for getObjectDescription");
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
    return `[MOCK] A detailed description of a ${prompt}. The object has a smooth surface, rounded edges, and a distinct color. It appears to be a 3D model suitable for printing.`;
  }

  if (!ai) throw new Error("GoogleGenAI client not initialized");

  const imagePart = fileToGenerativePart(base64Image, mimeType);
  const textPart = {
    text: `Identify the '${prompt}' in the image. Generate a highly detailed, descriptive paragraph about its 3D shape, form, texture, and key geometric features. This description will be used to create a 3D model, so be specific about its contours, depth, and structure from all angles.`
  };
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [imagePart, textPart] },
  });

  return response.text || "No description generated.";
};

const generateRenderedImages = async (description: string): Promise<string[]> => {
    if (USE_MOCK) {
      console.log("Using Mock Service for generateRenderedImages");
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate delay
      // Return placeholder images
      return [
        "https://placehold.co/512x512/333/FFF?text=Front+View",
        "https://placehold.co/512x512/333/FFF?text=Side+View",
        "https://placehold.co/512x512/333/FFF?text=Top+View",
        "https://placehold.co/512x512/333/FFF?text=Perspective+View"
      ];
    }

    if (!ai) throw new Error("GoogleGenAI client not initialized");

    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `Create a photorealistic 3D render of the following object on a neutral grey studio background with soft lighting: ${description}`,
        config: {
            numberOfImages: 4,
            aspectRatio: '1:1',
            outputMimeType: 'image/png'
        }
    });

    if (!response.generatedImages) {
        throw new Error("No images generated");
    }

    return response.generatedImages.map(img => `data:image/png;base64,${img.image.imageBytes}`);
};

const generateStlContent = async (description: string): Promise<string> => {
    if (USE_MOCK) {
      console.log("Using Mock Service for generateStlContent");
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
      return `solid object
  facet normal 0 0 0
    outer loop
      vertex 0 0 0
      vertex 1 0 0
      vertex 0 1 0
    endloop
  endfacet
endsolid object`;
    }

    if (!ai) throw new Error("GoogleGenAI client not initialized");

    const systemInstruction = `You are an expert in 3D modeling. Your task is to generate a simplified ASCII STL file format representation based on a textual description of an object. The STL should be syntactically correct but is for illustrative purposes. Do not include any explanation, just the STL code. Start with "solid object" and end with "endsolid object".`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate an ASCII STL representation for this object: ${description}`,
        config: {
          systemInstruction,
        }
    });
    
    // Clean up potential markdown code blocks
    let stlText = response.text || "";
    if (stlText.startsWith('```stl')) {
        stlText = stlText.substring(5);
    } else if (stlText.startsWith('```')) {
        stlText = stlText.substring(3);
    }
    if (stlText.endsWith('```')) {
        stlText = stlText.slice(0, -3);
    }
    return stlText.trim();
};


export const generate3dAssets = async (description: string): Promise<GeneratedAssets> => {
  try {
    const [images, stlContent] = await Promise.all([
      generateRenderedImages(description),
      generateStlContent(description),
    ]);

    return { images, stlContent };
  } catch (error) {
    console.error("Failed to generate 3D assets:", error);
    // Throwing a more informative error message
    throw new Error(`Failed to generate 3D assets: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};
