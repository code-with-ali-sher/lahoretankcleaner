import { BUSINESS, type Locale } from '../data/site';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Click-tracking placeholders for GA4 (`gtag`) and Meta Pixel (`fbq`).
 * Safe no-op when analytics scripts are not yet attached.
 */
export function trackEvent(
  eventName:
    | 'whatsapp_click'
    | 'phone_click'
    | 'language_switch'
    | 'quick_request_submit'
    | 'scene_chapter_jump',
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', eventName, params);
    }
  } catch {
    // Analytics must never interrupt user actions
  }
}

export function setLangCookie(locale: Locale): void {
  if (typeof document === 'undefined') return;
  try {
    document.cookie = `ltc_lang=${locale};path=/;max-age=${60 * 60 * 24 * 365};SameSite=Lax`;
  } catch {
    // Ignore restricted storage environments
  }
}

export function readSessionFlag(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

export function writeSessionFlag(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    // Ignore restricted storage environments
  }
}
