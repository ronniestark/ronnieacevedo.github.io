/*
 * Tipos de letra disponibles en el selector.
 *
 * - stack: valor de font-family que se aplica a TODA la página.
 * - google: familia de Google Fonts que se carga solo cuando se elige.
 *
 * Calibri, Times New Roman y Consolas son fuentes de Microsoft (no libres):
 * se usa la del sistema si está instalada y, si no, su equivalente libre con
 * las mismas métricas (Carlito, Tinos e Inconsolata).
 */
export const DEFAULT_FONT = 'default';

export const FONTS = [
  { id: 'inter', name: 'Inter', stack: "'Inter', sans-serif", google: 'Inter:wght@300;400;500;600;700;800' },
  { id: 'roboto', name: 'Roboto', stack: "'Roboto', sans-serif", google: 'Roboto:wght@300;400;500;700' },
  { id: 'ubuntu', name: 'Ubuntu', stack: "'Ubuntu', sans-serif", google: 'Ubuntu:wght@300;400;500;700' },
  { id: 'poppins', name: 'Poppins', stack: "'Poppins', sans-serif", google: 'Poppins:wght@300;400;500;600;700;800' },
  { id: 'montserrat', name: 'Montserrat', stack: "'Montserrat', sans-serif", google: 'Montserrat:wght@300;400;500;600;700;800' },
  { id: 'open-sans', name: 'Open Sans', stack: "'Open Sans', sans-serif", google: 'Open+Sans:wght@300;400;500;600;700;800' },
  { id: 'calibri', name: 'Calibri', stack: "Calibri, 'Carlito', sans-serif", google: 'Carlito:wght@400;700' },
  { id: 'times', name: 'Times New Roman', stack: "'Times New Roman', Times, 'Tinos', serif", google: 'Tinos:wght@400;700' },
  { id: 'consolas', name: 'Consolas', stack: "Consolas, 'Inconsolata', monospace", google: 'Inconsolata:wght@300;400;500;600;700;800' },
  { id: 'jetbrains-mono', name: 'JetBrains Mono', stack: "'JetBrains Mono', monospace", google: 'JetBrains+Mono:wght@300;400;500;600;700;800' },
];

export const findFont = (id) => FONTS.find((f) => f.id === id);
