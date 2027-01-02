import React, { useEffect } from 'react';
import { Star } from 'lucide-react';
import { CONSENT_CHANGED_EVENT, getStoredCookieConsent } from '../utils/cookies';

const GOOGLE_FAVORITES_SCRIPT_SRC = 'https://news.google.com/swg/js/v1/publisher.js';
const GOOGLE_FAVORITES_URL = 'https://www.google.com/preferences/favorites?q=ideasycoloresgt.site';

interface GoogleFavoriteButtonProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
}

export const GoogleFavoriteButton: React.FC<GoogleFavoriteButtonProps> = ({
  theme = 'light',
  compact = false,
}) => {
  // Google's widget sets third-party cookies, so it loads only once preferences are accepted.
  // The plain link below works either way.
  useEffect(() => {
    const loadWidget = () => {
      if (getStoredCookieConsent()?.preferences !== true) return;
      if (document.querySelector(`script[src="${GOOGLE_FAVORITES_SCRIPT_SRC}"]`)) return;
      const script = document.createElement('script');
      script.async = true;
      script.src = GOOGLE_FAVORITES_SCRIPT_SRC;
      document.head.appendChild(script);
    };
    loadWidget();
    window.addEventListener(CONSENT_CHANGED_EVENT, loadWidget);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, loadWidget);
  }, []);

  const isDark = theme === 'dark';

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${compact ? '' : 'pt-1'}`}>
      {/* Official Google Favorites / Preferred Sources widget mount */}
      <div
        {...({
          'google-favorites-btn': '',
          'data-label': 'source',
          'data-lang': 'es',
          'data-theme': isDark ? 'dark' : 'light',
        } as React.HTMLAttributes<HTMLDivElement>)}
        className="inline-flex empty:hidden"
      />

      {/* Direct official fallback link — works across all browsers, non-news domains & ad-blockers */}
      <a
        href={GOOGLE_FAVORITES_URL}
        target="_blank"
        rel="noopener noreferrer"
        id={isDark ? 'footer-btn-google-favorites' : 'editorial-btn-google-favorites'}
        aria-label="Agregar Ideas & Colores a favoritos en Google"
        className={
          isDark
            ? 'inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#151D30] border border-[#27324D] text-[#E8E9EE] hover:text-white hover:border-amber-400/60 text-xs font-bold transition-all'
            : 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-[#E8E9EE] hover:border-[#0059FF] text-[#090E19] hover:text-[#0059FF] text-xs font-bold transition-all shadow-xs'
        }
      >
        <Star
          className={`w-3.5 h-3.5 shrink-0 ${isDark ? 'text-amber-400 fill-amber-400' : 'text-[#0059FF]'}`}
          aria-hidden="true"
        />
        <span>{compact ? 'Favorito en Google' : 'Agregar a favoritos en Google'}</span>
      </a>
    </div>
  );
};
