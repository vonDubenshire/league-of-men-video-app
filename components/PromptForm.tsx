// Fix: Implement the PromptForm component for user input.
import React, { useState } from 'react';
import { FormInputData } from '../types';

interface PromptFormProps {
  onSubmit: (data: FormInputData) => void;
  isLoading: boolean;
}

const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            const base64 = result.split(',')[1];
            resolve({ base64, mimeType: file.type });
        };
        reader.onerror = (error) => reject(error);
    });
};


const PromptForm: React.FC<PromptFormProps> = ({ onSubmit, isLoading }) => {
  const [songTitle, setSongTitle] = useState('');
  const [lyrics, setLyrics] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!songTitle || !lyrics || !imageFile) {
        alert("Please fill in all fields and upload an image.");
        return;
    }

    const imageData = await fileToBase64(imageFile);

    onSubmit({
      songTitle,
      lyrics,
      image: imageData,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div>
            <label htmlFor="song-title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Song Title
            </label>
            <input
              type="text"
              id="song-title"
              value={songTitle}
              onChange={(e) => setSongTitle(e.target.value)}
              className="w-full px-4 py-2 border border-stone-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-brand-secondary focus:border-brand-secondary dark:bg-slate-700"
              placeholder="e.g., Halloween Hunger"
              required
            />
          </div>
          <div>
            <label htmlFor="lyrics" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Lyrics
            </label>
            <textarea
              id="lyrics"
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              rows={10}
              className="w-full px-4 py-2 border border-stone-300 dark:border-slate-600 rounded-md shadow-sm focus:ring-brand-secondary focus:border-brand-secondary dark:bg-slate-700"
              placeholder="Paste the song lyrics here..."
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
            Album Cover Image
          </label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-stone-300 dark:border-slate-600 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              {imagePreview ? (
                <img src={imagePreview} alt="Album cover preview" className="mx-auto h-48 w-48 object-cover rounded-md" />
              ) : (
                <svg
                  className="mx-auto h-12 w-12 text-slate-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              <div className="flex text-sm text-slate-600 dark:text-slate-400">
                <label
                  htmlFor="image-upload"
                  className="relative cursor-pointer bg-white dark:bg-slate-700 rounded-md font-medium text-brand-secondary hover:text-brand-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-secondary"
                >
                  <span>Upload a file</span>
                  <input id="image-upload" name="image-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" required />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-500">PNG, JPG, GIF up to 10MB</p>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button
          type="submit"
          disabled={isLoading || !songTitle || !lyrics || !imageFile}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-bold text-white bg-brand-primary hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Shredding...' : 'Generate Prompts'}
        </button>
      </div>
    </form>
  );
};

export default PromptForm;
