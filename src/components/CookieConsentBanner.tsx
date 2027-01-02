import React, { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import {
  CookieConsentPreferences,
  getStoredCookieConsent,
  saveCookieConsent,
} from '../utils/cookies';

interface CookieConsentBannerProps {
  forceOpenPreferences?: boolean;
  onCloseForcePreferences?: () => void;
  onOpenPrivacyPolicy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  forceOpenPreferences = false,
  onCloseForcePreferences,
  onOpenPrivacyPolicy,
}) => {
  const [hasConsentDecision, setHasConsentDecision] = useState<boolean>(() => {
    return getStoredCookieConsent() !== null;
  });
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [allowPreferences, setAllowPreferences] = useState<boolean>(() => {
    return getStoredCookieConsent()?.preferences ?? false;
  });
  const [allowAnalytics, setAllowAnalytics] = useState<boolean>(() => {
    return getStoredCookieConsent()?.analytics ?? false;
  });

  useEffect(() => {
    if (forceOpenPreferences) {
      const stored = getStoredCookieConsent();
      if (stored) {
        setAllowPreferences(stored.preferences);
        setAllowAnalytics(stored.analytics);
      }
      setShowPreferencesModal(true);
    }
  }, [forceOpenPreferences]);

  useEffect(() => {
    if (!showPreferencesModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPreferencesModal(false);
        onCloseForcePreferences?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showPreferencesModal, onCloseForcePreferences]);

  const applyAndClose = (
    preferences: boolean,
    analytics: boolean
  ): CookieConsentPreferences => {
    const saved = saveCookieConsent(preferences, analytics);
    setAllowPreferences(saved.preferences);
    setAllowAnalytics(saved.analytics);
    setHasConsentDecision(true);
    setShowPreferencesModal(false);
    onCloseForcePreferences?.();
    return saved;
  };

  const handleOnlyNecessary = () => applyAndClose(false, false);
  const handleAcceptAll = () => applyAndClose(true, true);
  const handleSaveCustom = () => applyAndClose(allowPreferences, allowAnalytics);

  if (hasConsentDecision && !showPreferencesModal) {
    return null;
  }

  return (
    <>
      {/* Full-width Bottom Cookie Consent Bar (zero layout shift: fixed positioning) */}
      {!hasConsentDecision && !showPreferencesModal && (
        <section
          role="region"
          aria-label="Tus Preferencias de Cookies"
          className="fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-200 shadow-[0_-10px_35px_rgba(9,14,25,0.14)] px-4 sm:px-8 py-4 sm:py-5"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-4">
            <div className="space-y-1.5 text-left">
              <div className="flex items-center gap-2">
                <Cookie className="w-4 h-4 text-[#0059FF] shrink-0" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-bold text-[#090E19] font-display leading-tight">
                  Tus Preferencias de Cookies
                </h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                Usamos cookies esenciales para que el sitio funcione y opcionales para recordar tus preferencias y
                medir visitas. Más detalles en nuestra{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacyPolicy}
                  className="text-[#0059FF] hover:text-[#0046CC] underline font-semibold cursor-pointer inline"
                >
                  Política de Cookies.
                </button>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleOnlyNecessary}
                className="min-h-[42px] px-5 py-2.5 rounded-md bg-[#090E19] hover:bg-[#151D30] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Solo necesarias
              </button>
              <button
                type="button"
                onClick={() => setShowPreferencesModal(true)}
                className="min-h-[42px] px-5 py-2.5 rounded-md bg-[#090E19] hover:bg-[#151D30] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Configurar preferencias</span>
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[42px] px-5 py-2.5 rounded-md bg-[#0059FF] hover:bg-[#0046CC] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Aceptar todas
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Granular Cookie Preferences Modal */}
      {showPreferencesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
        >
          <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-left">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#0059FF] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="cookie-prefs-title" className="text-base font-bold text-[#090E19] font-display">
                    Configurar Preferencias de Cookies
                  </h2>
                  <p className="text-xs text-[#525663]">
                    Ideas &amp; Colores Multi-Servicios Guatemala
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowPreferencesModal(false);
                  onCloseForcePreferences?.();
                }}
                className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center cursor-pointer"
                aria-label="Cerrar configuración de cookies"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 max-h-[65vh] overflow-y-auto">
              {/* 1. Necessary */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-bold text-[#090E19]">Esenciales</h3>
                  <p className="text-xs text-[#525663]">
                    Necesarias para que el sitio y el formulario funcionen.
                  </p>
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-emerald-700 text-white shrink-0">
                  Siempre activas
                </span>
              </div>

              {/* 2. Personalization */}
              <label className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#0059FF]/50 flex items-center justify-between gap-4 cursor-pointer">
                <div className="space-y-0.5">
                  <span className="block text-sm font-bold text-[#090E19]">Preferencias</span>
                  <span className="block text-xs text-[#525663]">
                    Recuerdan tus colores y cálculos y activan el botón de favoritos de Google.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={allowPreferences}
                  onChange={(e) => setAllowPreferences(e.target.checked)}
                  className="w-5 h-5 accent-[#0059FF] rounded cursor-pointer shrink-0"
                />
              </label>

              {/* 3. Analytics */}
              <label className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#0059FF]/50 flex items-center justify-between gap-4 cursor-pointer">
                <div className="space-y-0.5">
                  <span className="block text-sm font-bold text-[#090E19]">Estadísticas</span>
                  <span className="block text-xs text-[#525663]">
                    Miden visitas de forma anónima para mejorar el sitio.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={allowAnalytics}
                  onChange={(e) => setAllowAnalytics(e.target.checked)}
                  className="w-5 h-5 accent-[#0059FF] rounded cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={handleOnlyNecessary}
                className="min-h-[42px] px-4 py-2 rounded-md bg-[#090E19] hover:bg-[#151D30] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Solo necesarias
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="min-h-[42px] px-4 py-2 rounded-md bg-white hover:bg-slate-100 text-[#090E19] border border-slate-300 text-xs font-bold transition-colors cursor-pointer"
              >
                Guardar preferencias
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="min-h-[42px] px-4 py-2 rounded-md bg-[#0059FF] hover:bg-[#0046CC] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Aceptar todas
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
