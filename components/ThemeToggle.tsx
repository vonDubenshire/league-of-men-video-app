import React from 'react';
import { SunIcon, MoonIcon, DesktopIcon } from './icons';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeToggleProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, setTheme }) => {
  const themes: { name: Theme; icon: React.FC<{className?: string}> }[] = [
    { name: 'light', icon: SunIcon },
    { name: 'dark', icon: MoonIcon },
    { name: 'system', icon: DesktopIcon },
  ];

  return (
    <div className="flex items-center space-x-1 bg-stone-200 dark:bg-slate-700 p-1 rounded-full">
      {themes.map((t) => (
        <button
          key={t.name}
          onClick={() => setTheme(t.name)}
          className={`p-2 rounded-full transition-colors focus:outline-none ${
            theme === t.name
              ? 'bg-white dark:bg-slate-800 text-brand-primary'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
          title={`Switch to ${t.name.charAt(0).toUpperCase() + t.name.slice(1)} theme`}
        >
          <t.icon className="w-5 h-5" />
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;