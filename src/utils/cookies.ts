export interface CookieConsentPreferences {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

export const COOKIE_CONSENT_STORAGE_KEY = 'iyc_cookie_consent_v1';
export const CONSENT_CHANGED_EVENT = 'iyc:consent-changed';

export function applyGoogleConsentMode(prefs: CookieConsentPreferences): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  const gtagFn =
    typeof window.gtag === 'function'
      ? window.gtag
      : (...args: unknown[]) => {
          window.dataLayer?.push(args);
        };

  gtagFn('consent', 'update', {
    functionality_storage: prefs.preferences ? 'granted' : 'denied',
    personalization_storage: prefs.preferences ? 'granted' : 'denied',
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

export function getStoredCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.preferences !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      preferences: parsed.preferences,
      analytics: parsed.analytics,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(
  preferences: boolean,
  analytics: boolean
): CookieConsentPreferences {
  const next: CookieConsentPreferences = {
    necessary: true,
    preferences,
    analytics,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota / private-browsing errors safely
    }
  }

  applyGoogleConsentMode(next);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  }
  return next;
}
