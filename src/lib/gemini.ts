import { GoogleGenAI, Type, ThinkingLevel, Modality } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. AI features will not work.");
}

export const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const models = {
  chat: "gemini-3.1-pro-preview",
  flash: "gemini-3-flash-preview",
  lite: "gemini-3.1-flash-lite-preview",
  imageGen: "gemini-3-pro-image-preview",
  imageGenFlash: "gemini-3.1-flash-image-preview",
  videoGen: "veo-3.1-fast-generate-preview",
  vision: "gemini-3.1-pro-preview",
};

export interface Message {
  role: "user" | "model";
  content: string;
  parts?: any[];
}

export async function chatWithGemini(messages: Message[], systemInstruction?: string) {
  const response = await ai.models.generateContent({
    model: models.chat,
    contents: messages.map(m => ({
      role: m.role,
      parts: m.parts || [{ text: m.content }]
    })),
    config: {
      systemInstruction: systemInstruction || "You are a helpful AI assistant.",
    }
  });
  return response.text;
}

export async function generateImage(prompt: string, config: { aspectRatio: string, imageSize: string }) {
  const response = await ai.models.generateContent({
    model: models.imageGen,
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: config.aspectRatio as any,
        imageSize: config.imageSize as any,
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
}

export async function analyzeImage(prompt: string, base64Image: string, mimeType: string) {
  const response = await ai.models.generateContent({
    model: models.vision,
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType } },
        { text: prompt }
      ]
    }
  });
  return response.text;
}

export async function generateVideo(prompt: string, config: { aspectRatio: "16:9" | "9:16" }) {
  const operation = await ai.models.generateVideos({
    model: models.videoGen,
    prompt,
    config: {
      numberOfVideos: 1,
      aspectRatio: config.aspectRatio,
      resolution: "1080p"
    }
  });

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000));
    // In a real app, we'd poll or use a webhook, but here we'll just wait
    // Note: generateVideos returns an operation that we need to check
  }

  if (operation.response?.generatedVideos?.[0]?.video?.uri) {
    return operation.response.generatedVideos[0].video.uri;
  }
  throw new Error("Video generation failed");
}
