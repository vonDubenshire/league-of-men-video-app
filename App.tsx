// Fix: Implement the main App component, state management, and component composition.
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import PromptSuggestions from './components/PromptSuggestions';
import { type Theme } from './components/ThemeToggle';
import { generatePromptSuggestions } from './services/geminiService';
import { FormInputData, PromptSuggestion } from './types';

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const storedTheme = localStorage.getItem('theme') as Theme | null;
      if (storedTheme) return storedTheme;
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  const [suggestions, setSuggestions] = useState<PromptSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (theme === 'system') {
      document.documentElement.classList.toggle('dark', isSystemDark);
    } else {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
  };

  const handleFormSubmit = async (data: FormInputData) => {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);

    try {
      const result = await generatePromptSuggestions(data);
      setSuggestions(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Header theme={theme} setTheme={handleSetTheme} />
        <main>
          <div className="bg-white dark:bg-slate-800/50 p-6 sm:p-8 rounded-xl shadow-md border border-stone-200 dark:border-slate-700/50">
            <PromptForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
          <div className="mt-12">
            <PromptSuggestions suggestions={suggestions} isLoading={isLoading} error={error} />
          </div>
        </main>
        <footer className="text-center mt-12 py-4 text-xs text-slate-400 dark:text-slate-600">
            <p>&copy; {new Date().getFullYear()} The League of Men. All rights reserved. Probably.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
