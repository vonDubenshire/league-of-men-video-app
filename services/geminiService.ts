// Fix: Implement Gemini API service to generate prompt suggestions.
import { GoogleGenAI, Type } from '@google/genai';
import { FormInputData, PromptSuggestion } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateSystemPrompt = (): string => {
  return `You are an expert prompt creator for the Veo video generation model, specializing in creating absurd, unhinged, and hilarious content. You work for the satirical band "The League of Men," known for their ridiculous and often gross-out humor, similar in spirit to Tenacious D.

Your task is to generate 2 distinct, creative video prompts based on the provided song title, lyrics, and album cover image. These prompts will be used to create short, 10-second animated "album cover" style videos for Suno.com.

**Video Constraints:**
- Duration: Maximum 10 seconds.
- Aspect Ratio: 9x16 (portrait).
- Resolution: At least 720px tall.
- File Format: MP4 or MOV.
- Style: Animated, short, like a looping album cover video.

**Your Output MUST:**
1.  Be in JSON format.
2.  Contain 2 suggestions.
3.  Each suggestion must have a 'prompt' and a 'rationale'.
4.  The 'prompt' should be a detailed, descriptive text prompt for the Veo model. It should be evocative and capture the insane humor of "The League of Men." Think visually and dynamically.
5.  The 'rationale' should briefly explain why the prompt is a good fit for the song and the band's style.

Analyze the provided song context (title, lyrics, image) to generate prompts that are deeply rooted in the song's absurd narrative. Go for maximum ridiculousness.`;
};

export const generatePromptSuggestions = async (
  input: FormInputData
): Promise<PromptSuggestion[]> => {
  try {
    const model = 'gemini-2.5-pro';

    const userPromptParts: any[] = [
      { text: `Here is the song context:\n` },
      { text: `Song Title: ${input.songTitle}\n\n` },
      { text: `Lyrics:\n${input.lyrics}\n\n` },
    ];
    
    if (input.image) {
        userPromptParts.push({ text: `Analyze this cover image:\n` });
        userPromptParts.push({
            inlineData: {
                data: input.image.base64,
                mimeType: input.image.mimeType,
            },
        });
    }

    userPromptParts.push({ text: `\nPlease generate 2 video prompt suggestions based on this context.` });

    const response = await ai.models.generateContent({
      model: model,
      contents: [{ role: 'user', parts: userPromptParts }],
      config: {
        systemInstruction: generateSystemPrompt(),
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              description: 'An array of two prompt suggestions.',
              items: {
                type: Type.OBJECT,
                properties: {
                  prompt: {
                    type: Type.STRING,
                    description: 'The detailed Veo video generation prompt.',
                  },
                  rationale: {
                    type: Type.STRING,
                    description: 'The rationale behind the prompt suggestion.',
                  },
                },
                required: ['prompt', 'rationale'],
              },
            },
          },
          required: ['suggestions'],
        },
      },
    });

    const responseText = response.text.trim();
    const result = JSON.parse(responseText);

    if (result.suggestions && Array.isArray(result.suggestions)) {
      return result.suggestions as PromptSuggestion[];
    } else {
      throw new Error('Invalid response format from API.');
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate suggestions: ${error.message}`);
    }
    throw new Error('An unknown error occurred while generating suggestions.');
  }
};
