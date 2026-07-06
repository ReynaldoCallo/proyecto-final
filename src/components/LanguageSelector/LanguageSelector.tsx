import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';
import { Language } from '../../types';

function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  return (
    <select aria-label="Idioma" className="selector" value={language} onChange={(event) => setLanguage(event.target.value as Language)}>
      <option value="es">ES</option>
      <option value="en">EN</option>
    </select>
  );
}

export default LanguageSelector;
