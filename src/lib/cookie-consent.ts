export type CookieConsentChoice = {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
  version: number;
};

export const COOKIE_CONSENT_KEY = "mak-cookie-consent";
export const COOKIE_CONSENT_VERSION = 1;

export function readCookieConsent(): CookieConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookieConsentChoice;
    if (parsed.version !== COOKIE_CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean): CookieConsentChoice {
  const choice: CookieConsentChoice = {
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
    version: COOKIE_CONSENT_VERSION,
  };
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(choice));
  return choice;
}

export function hasCookieConsent(): boolean {
  return readCookieConsent() !== null;
}
