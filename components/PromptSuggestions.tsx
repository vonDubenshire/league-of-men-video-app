import React, { useState } from 'react';
import { PromptSuggestion } from '../types';
import { CopyIcon, CheckIcon } from './icons';
import LoadingSpinner from './LoadingSpinner';

interface PromptSuggestionsProps {
  suggestions: PromptSuggestion[];
  isLoading: boolean;
  error: string | null;
}

const SuggestionCard: React.FC<{ suggestion: PromptSuggestion; index: number }> = ({ suggestion, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(suggestion.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-700/50 border border-stone-200 dark:border-slate-700 rounded-lg p-6 shadow-lg transition-transform hover:scale-[1.02] hover:border-brand-secondary">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-brand-secondary">Suggestion #{index + 1}</h3>
        <button
          onClick={handleCopy}
          className="p-2 rounded-full bg-stone-200 dark:bg-slate-600 hover:bg-brand-primary text-slate-600 dark:text-slate-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-brand-secondary"
          title="Copy Prompt"
        >
          {copied ? <CheckIcon className="w-5 h-5 text-green-500 dark:text-green-400" /> : <CopyIcon className="w-5 h-5" />}
        </button>
      </div>
      <p className="font-mono text-slate-800 dark:text-slate-200 bg-stone-100 dark:bg-slate-800/70 p-4 rounded-md mb-4 text-sm whitespace-pre-wrap">{suggestion.prompt}</p>
      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">Rationale:</h4>
      <p className="text-slate-600 dark:text-slate-400 italic text-sm">{suggestion.rationale}</p>
    </div>
  );
};

const PromptSuggestions: React.FC<PromptSuggestionsProps> = ({ suggestions, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="text-center p-8">
        <LoadingSpinner />
        <p className="mt-4 text-lg font-semibold text-brand-secondary animate-pulse">
          Brewing up some insanity...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-500/50 rounded-lg">
        <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">An Error Occurred</h3>
        <p className="mt-2 text-red-800 dark:text-red-300">{error}</p>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="text-center p-8 border-2 border-dashed border-stone-300 dark:border-slate-700 rounded-lg">
        <h3 className="text-2xl font-bold text-slate-600 dark:text-slate-400">Awaiting Your Genius</h3>
        <p className="mt-2 text-slate-400 dark:text-slate-500">Fill out the form and let the madness begin.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
        <h2 className="text-3xl font-bold text-center">Generated Prompts</h2>
        {suggestions.map((s, i) => (
            <SuggestionCard key={i} suggestion={s} index={i} />
        ))}
    </div>
  );
};

export default PromptSuggestions;