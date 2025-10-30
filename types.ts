// Fix: Define interfaces for prompt suggestions and form data.
export interface PromptSuggestion {
  prompt: string;
  rationale: string;
}

export interface FormInputData {
  songTitle: string;
  lyrics: string;
  image: {
    base64: string;
    mimeType: string;
  } | null;
}
