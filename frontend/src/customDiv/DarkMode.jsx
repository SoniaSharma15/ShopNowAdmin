import React, { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';

const themes = [
  { name: "light", label: "Light" },
  { name: "dark", label: "Dark" },
  { name: "cupcake", label: "Cupcake" },
  { name: "forest", label: "Forest" },
  { name: "bumblebee", label: "Bumblebee" },
  { name: "emerald", label: "Emerald" },
  { name: "corporate", label: "Corporate" },
  { name: "synthwave", label: "Synthwave" },
  { name: "retro", label: "Retro" },
  { name: "valentine", label: "Valentine" },
  { name: "halloween", label: "Halloween" },
  { name: "garden", label: "Garden" },
  { name: "lofi", label: "Lofi" },
  { name: "pastel", label: "Pastel" },
  { name: "fantasy", label: "Fantasy" },
  { name: "wireframe", label: "Wireframe" },
  { name: "black", label: "Black" },
  { name: "luxury", label: "Luxury" },
  { name: "dracula", label: "Dracula" },
  { name: "cmyk", label: "CMYK" },
  { name: "autumn", label: "Autumn" },
  { name: "business", label: "Business" },
  { name: "acid", label: "Acid" },
  { name: "lemonade", label: "Lemonade" },
  { name: "night", label: "Night" },
  { name: "coffee", label: "Coffee" },
  { name: "winter", label: "Winter" },
  { name: "dim", label: "Dim" },
  { name: "nord", label: "Nord" },
  { name: "sunset", label: "Sunset" },
];

function DarkMode() {
  const [showAll, setShowAll] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('light');

  // Load theme from localStorage on mount
  useEffect(() => {
    const storedTheme = localStorage.getItem('selected-theme');
    if (storedTheme) {
      setSelectedTheme(storedTheme);
      document.documentElement.setAttribute('data-theme', storedTheme);
    }
  }, []);

  // Handle theme change
  const handleThemeChange = (themeName) => {
    setSelectedTheme(themeName);
    localStorage.setItem('selected-theme', themeName);
    document.documentElement.setAttribute('data-theme', themeName);
  };

  const visibleThemes = showAll ? themes : themes.slice(0, 5);

  return (
    <div className="dropdown dropdown-bottom">
      <div tabIndex={0} role="button" className="btn m-1">
        <Palette />
        <svg
          width="12px"
          height="12px"
          className="inline-block h-2 w-2 fill-current opacity-60 ml-1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 2048 2048"
        >
          <path d="M1799 349l242 241-1017 1017L7 590l242-241 775 775 775-775z"></path>
        </svg>
      </div>
      <ul
        tabIndex={0}
        className="dropdown-content bg-base-300 rounded-box z-10 w-44 p-2 shadow-2xl max-h-64 overflow-y-auto right-0 !top-12"
      >
        {visibleThemes.map((theme) => (
          <li key={theme.name}>
            <input
              type="radio"
              name="theme-dropdown"
              className="theme-controller w-full btn btn-sm btn-ghost justify-start"
              aria-label={theme.label}
              value={theme.name}
              checked={selectedTheme === theme.name}
              onChange={() => handleThemeChange(theme.name)}
            />
          </li>
        ))}
        <li>
          <div
            className="mt-2 flex justify-center hover:cursor-pointer"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? '▲' : '▼'}
          </div>
        </li>
      </ul>
    </div>
  );
}

export default DarkMode;