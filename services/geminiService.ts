
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generateStreamlitCode = async (url: string) => {
  const prompt = `
    The user wants to create a Streamlit application based on the content of this Google Slides/PowerPoint: ${url}.
    
    1. Analyze the structure of the presentation (likely a pitch deck or business report).
    2. Generate clean, professional Streamlit Python code that replicates the logic and flow described in the presentation.
    3. Include a title, summary of the presentation, and key features.
    
    Output the response in the following JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          pythonCode: { type: Type.STRING },
          keyFeatures: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          }
        },
        required: ["title", "summary", "pythonCode", "keyFeatures"]
      }
    }
  });

  return JSON.parse(response.text);
};
