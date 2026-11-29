import { Type, ChevronDown } from 'lucide-react';
import { useFont } from '../theme/FontContext';
import { DEFAULT_FONT, FONTS } from '../theme/fonts';
import { useLanguage } from '../i18n/LanguageContext';

const FontSelector = () => {
  const { font, setFont } = useFont();
  const { t } = useLanguage();

  return (
    <label
      title={t.fuente.label}
      className="relative flex-shrink-0 flex items-center gap-1.5 pl-3 pr-2 py-2 rounded-full text-[0.8rem] sm:text-sm font-semibold text-cyan-400 border border-cyan-500/30 bg-slate-800/50 hover:bg-slate-800 hover:text-cyan-300 transition-all duration-300 cursor-pointer"
    >
      <Type className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" aria-hidden="true" />
      <span className="sr-only">{t.fuente.label}</span>
      <select
        value={font}
        onChange={(e) => setFont(e.target.value)}
        className="appearance-none bg-transparent pr-5 outline-none cursor-pointer max-w-[8.5rem] sm:max-w-[10rem] truncate"
      >
        <option value={DEFAULT_FONT} className="bg-slate-900 text-slate-200">
          {t.fuente.predeterminada}
        </option>
        {FONTS.map((f) => (
          <option key={f.id} value={f.id} className="bg-slate-900 text-slate-200" style={{ fontFamily: f.stack }}>
            {f.name}
          </option>
        ))}
      </select>
      <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 pointer-events-none" aria-hidden="true" />
    </label>
  );
};

export default FontSelector;
