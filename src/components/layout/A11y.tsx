import { useEffect } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

/** Keeps the page's `lang` attribute in step with the chosen language. */
export function LangSync() {
  const { currentLanguage } = useTranslation();
  useEffect(() => {
    document.documentElement.lang = currentLanguage?.startsWith('fil')
      ? 'fil'
      : 'en';
  }, [currentLanguage]);
  return null;
}

/** First focusable element: lets keyboard users jump past the menus. */
export function SkipLink() {
  const { currentLanguage } = useTranslation();
  const isFil = currentLanguage?.startsWith('fil');
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] rounded-full bg-sun px-5 py-3 text-sm font-semibold text-ink shadow-lg"
    >
      {isFil ? 'Lumaktaw sa pangunahing nilalaman' : 'Skip to main content'}
    </a>
  );
}
