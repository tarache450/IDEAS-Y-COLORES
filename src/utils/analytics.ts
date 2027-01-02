/**
 * CSP-safe Google Analytics 4 (GA4) loader & conversion tracker.
 * Activated automatically when VITE_GA_MEASUREMENT_ID (G-XXXXXXXXXX) is set.
 */
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

import { CONSENT_CHANGED_EVENT, getStoredCookieConsent } from './cookies';

const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-NBKE5WJMDH').trim();
const VALID_GA4_PATTERN = /^G-[A-Z0-9]{6,}$/i;

export function isGoogleAnalyticsConfigured(): boolean {
  return VALID_GA4_PATTERN.test(GA_MEASUREMENT_ID);
}

// Opt-in: nothing is measured until the visitor explicitly accepts statistics
function isAnalyticsAllowed(): boolean {
  return getStoredCookieConsent()?.analytics === true;
}

function loadExternalGtag(): void {
  if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

function setAnalyticsDisabled(disabled: boolean): void {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = disabled;
}

function deleteAnalyticsCookies(): void {
  const host = window.location.hostname;
  const domains = ['', `; domain=${host}`, `; domain=.${host.replace(/^www\./, '')}`];
  document.cookie
    .split(';')
    .map((entry) => entry.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
      });
    });
}

export function trackGaEvent(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !isAnalyticsAllowed()) return;
  window.gtag('event', eventName, params);
}

export function trackGaPageView(pagePath: string, pageTitle: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function' || !isAnalyticsAllowed()) return;
  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
}

export function initGoogleAnalytics(): void {
  if (typeof window === 'undefined' || !isGoogleAnalyticsConfigured()) return;

  const stored = getStoredCookieConsent();
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // gtag.js only processes `arguments` objects; a plain array is silently ignored
      window.dataLayer?.push(arguments);
    };
  }

  // Emit Consent Mode v2 defaults before gtag/js loads: everything stays denied until accepted
  window.gtag('consent', 'default', {
    functionality_storage: stored?.preferences ? 'granted' : 'denied',
    personalization_storage: stored?.preferences ? 'granted' : 'denied',
    analytics_storage: stored?.analytics ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    // App.tsx sends page_view on first render and on every route change
    send_page_view: false,
    anonymize_ip: true,
  });

  let allowed = isAnalyticsAllowed();
  setAnalyticsDisabled(!allowed);
  if (!allowed) deleteAnalyticsCookies();

  // Defer external gtag/js until human interaction so initial LCP/TBT stays unblocked
  const interactionEvents: Array<keyof WindowEventMap> = [
    'pointerdown',
    'keydown',
    'touchstart',
    'wheel',
    'scroll',
  ];
  const onFirstInteraction = () => {
    if (!isAnalyticsAllowed()) return;
    interactionEvents.forEach((ev) => window.removeEventListener(ev, onFirstInteraction));
    loadExternalGtag();
  };
  interactionEvents.forEach((ev) => {
    window.addEventListener(ev, onFirstInteraction, { passive: true });
  });

  window.addEventListener(CONSENT_CHANGED_EVENT, () => {
    const wasAllowed = allowed;
    allowed = isAnalyticsAllowed();
    setAnalyticsDisabled(!allowed);
    if (!allowed) {
      deleteAnalyticsCookies();
    } else if (!wasAllowed) {
      loadExternalGtag();
      // The view the visitor is on was skipped while consent was pending
      trackGaPageView(window.location.pathname + window.location.hash, document.title);
    }
  });

  // Track outbound WhatsApp and telephone lead clicks cleanly without duplicating UI handlers
  document.addEventListener(
    'click',
    (event) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me/')) {
        trackGaEvent('generate_lead', { method: 'whatsapp', link_url: href });
      } else if (href.startsWith('tel:')) {
        trackGaEvent('generate_lead', { method: 'phone_call', link_url: href });
      }
    },
    { passive: true }
  );
}
