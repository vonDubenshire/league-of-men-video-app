import React from 'react';
import ThemeToggle, { type Theme } from './ThemeToggle';
import { MusicNoteIcon } from './icons';

interface HeaderProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const Header: React.FC<HeaderProps> = ({ theme, setTheme }) => {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8">
      <div className="flex items-center space-x-4">
        <img
          src="https://cdn1.suno.ai/42a318b2.webp"
          alt="The League of Men logo"
          className="h-20 w-20 rounded-lg object-cover border-2 border-brand-primary/50 shadow-lg"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100">
            The League of Men
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Official VEO Prompt Shredder
          </p>
          <a
            href="https://suno.com/@bigdickenergy"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-sm text-brand-secondary hover:text-brand-primary dark:text-teal-400 dark:hover:text-orange-400 transition-colors group"
          >
            <MusicNoteIcon className="w-4 h-4" />
            <span className="font-semibold group-hover:underline">Listen to The League of Men on Suno</span>
          </a>
        </div>
      </div>
      <div className="flex-shrink-0">
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </header>
  );
};

export default Header;