import { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_FONT, findFont } from './fonts';

const FontContext = createContext();

const getInitialFont = () => {
  try {
    const saved = localStorage.getItem('font');
    if (saved && (saved === DEFAULT_FONT || findFont(saved))) return saved;
  } catch {
    /* localStorage no disponible */
  }
  return DEFAULT_FONT;
};

// Inserta el <link> de Google Fonts una sola vez por familia
const loadGoogleFont = (font) => {
  const id = `font-${font.id}`;
  if (document.getElementById(id)) return;
  const link = document.createElement('link');
  link.id = id;
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${font.google}&display=swap`;
  document.head.appendChild(link);
};

export const FontProvider = ({ children }) => {
  const [font, setFont] = useState(getInitialFont);

  useEffect(() => {
    const root = document.documentElement;
    const selected = findFont(font);

    if (selected) {
      loadGoogleFont(selected);
      // Tailwind lee estas variables en font-sans y font-mono (ver tailwind.config.js)
      root.style.setProperty('--font-sans', selected.stack);
      root.style.setProperty('--font-mono', selected.stack);
    } else {
      root.style.removeProperty('--font-sans');
      root.style.removeProperty('--font-mono');
    }

    try {
      localStorage.setItem('font', font);
    } catch {
      /* ignorar */
    }
  }, [font]);

  return (
    <FontContext.Provider value={{ font, setFont }}>
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
