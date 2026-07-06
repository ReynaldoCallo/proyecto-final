import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { FontSize } from '../../types';

interface FontContextValue {
  fontSize: FontSize;
  setFontSize: (fontSize: FontSize) => void;
}

const FontContext = createContext<FontContextValue | undefined>(undefined);

export function FontProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>('normal');

  useEffect(() => {
    document.documentElement.dataset.font = fontSize;
  }, [fontSize]);

  const value = useMemo(() => ({ fontSize, setFontSize }), [fontSize]);
  return <FontContext.Provider value={value}>{children}</FontContext.Provider>;
}

export function useFont() {
  const context = useContext(FontContext);
  if (!context) {
    throw new Error('useFont debe utilizarse dentro de FontProvider');
  }
  return context;
}
