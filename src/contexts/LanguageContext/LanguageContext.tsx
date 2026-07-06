import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { Language } from '../../types';
import { translate } from '../../utils/translations';

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es');
  const value = useMemo(() => ({ language, setLanguage, t: (key: string) => translate(language, key) }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe utilizarse dentro de LanguageProvider');
  }
  return context;
}
