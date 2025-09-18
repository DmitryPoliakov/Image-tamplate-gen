import { GoogleGenAI, Modality, Part } from "@google/genai";

// Helper to convert a File object to a GoogleGenAI.Part object.
const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64EncodedDataPromise = new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        // The result looks like "data:image/jpeg;base64,...."
        // We need to remove the "data:image/jpeg;base64," prefix.
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error("Failed to read file as a data URL."));
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });

  const base64EncodedData = await base64EncodedDataPromise;

  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

/**
 * Generates an image by editing a user-provided image with a text prompt.
 * @param imageFile The user's uploaded image file.
 * @param prompt The text prompt for editing the image.
 * @returns A base64 data URL of the generated image, or null on failure.
 */
export const generateImageFromTemplate = async (
  imageFile: File,
  prompt: string
): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

    const imagePart = await fileToGenerativePart(imageFile);
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        // Must include both Modality.IMAGE and Modality.TEXT for this model.
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const candidate = response?.candidates?.[0];

    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
      }
    }
    
    console.warn("No image was generated in the response.", response);
    alert("The AI did not return an image. This could be due to a safety block or an issue with the prompt. Please try a different prompt or image.");
    return null;
  } catch (error) {
    console.error("Error generating image:", error);
    alert(`An error occurred while generating the image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    return null;
  }
};

/**
 * Applies a retouching effect to an existing image using a base64 data URL.
 * @param base64DataUrl The base64 data URL of the image to retouch.
 * @param prompt The text prompt describing the retouching effect.
 * @returns A new base64 data URL of the retouched image, or null on failure.
 */
export const retouchImage = async (
  base64DataUrl: string,
  prompt: string
): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

    // Extract mime type and base64 data from the data URL
    const match = base64DataUrl.match(/^data:(image\/.+);base64,(.+)$/);
    if (!match) {
      throw new Error("Invalid base64 data URL format.");
    }
    const mimeType = match[1];
    const base64Data = match[2];

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    };
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const candidate = response?.candidates?.[0];

    if (candidate?.content?.parts) {
        for (const part of candidate.content.parts) {
          if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
          }
        }
    }

    console.warn("No image was generated in the retouch response.", response);
    alert("The AI did not return a retouched image. This could be due to a safety block.");
    return null;
  } catch (error) {
    console.error("Error retouching image:", error);
    alert(`An error occurred while retouching the image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    return null;
  }
};