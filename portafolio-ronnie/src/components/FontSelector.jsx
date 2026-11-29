import { ALargeSmall } from 'lucide-react';
import { useFont } from '../theme/FontContext';
import { DEFAULT_FONT, FONTS, findFont } from '../theme/fonts';
import { useLanguage } from '../i18n/LanguageContext';

// Botón redondo solo con ícono (igual que el de tema). El <select> va encima,
// transparente, para que al hacer clic se abra la lista nativa de fuentes.
const FontSelector = () => {
  const { font, setFont } = useFont();
  const { t } = useLanguage();
  const current = findFont(font)?.name ?? t.fuente.predeterminada;
  const label = `${t.fuente.label}: ${current}`;

  return (
    <div
      title={label}
      className="snap-end relative flex-shrink-0 flex items-center justify-center p-2 rounded-full text-cyan-400 border border-cyan-500/30 bg-slate-800/50 hover:bg-slate-800 hover:text-cyan-300 focus-within:ring-2 focus-within:ring-cyan-500/50 transition-all duration-300"
    >
      <ALargeSmall className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
      <select
        value={font}
        onChange={(e) => setFont(e.target.value)}
        aria-label={label}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      >
        <option value={DEFAULT_FONT}>{t.fuente.predeterminada}</option>
        {FONTS.map((f) => (
          <option key={f.id} value={f.id} style={{ fontFamily: f.stack }}>
            {f.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FontSelector;
