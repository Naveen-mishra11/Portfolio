"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { name: 'light', icon: Sun, color: 'text-yellow-500' },
    { name: 'dark', icon: Moon, color: 'text-blue-400' },
    { name: 'system', icon: Monitor, color: 'text-gray-600 dark:text-gray-300' }
  ];

  const currentTheme = themes.find(t => t.name === theme) || themes[2];
  const CurrentIcon = currentTheme.icon;

  return (
    <div className="relative group">
      <button
        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200"
        aria-label="Toggle theme"
      >
        <CurrentIcon className={`w-5 h-5 ${currentTheme.color}`} />
      </button>
      
      {/* Theme Options Dropdown */}
      <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="p-2 space-y-1">
          {themes.map((themeOption) => {
            const Icon = themeOption.icon;
            return (
              <button
                key={themeOption.name}
                onClick={() => setTheme(themeOption.name)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                  theme === themeOption.name ? 'bg-gray-100 dark:bg-gray-700 font-medium' : ''
                }`}
              >
                <Icon className={`w-4 h-4 ${themeOption.color}`} />
                <span className="capitalize">{themeOption.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
