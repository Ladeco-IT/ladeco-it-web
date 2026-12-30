// Remembers whether the visitor allows Google's tracking cookies.
export type Consent = "granted" | "denied";
export type ConsentState = Consent | "unset" | "loading";

const storageKey = "ladeco-cookie-consent";
// Ask again after six months.
const maxAgeMs = 1000 * 60 * 60 * 24 * 182;
const trackingCookiePattern = /^(_ga|_gid|_gat|_gcl|_gac)/;

const listeners = new Set<() => void>();
// Used when localStorage is unavailable, so the choice at least holds for this visit.
let memoryConsent: Consent | null = null;
let isSettingsOpen = false;

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribeToConsent(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function getConsent(): ConsentState {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey) ?? "null") as {
      value?: unknown;
      savedAt?: unknown;
    } | null;

    if (
      stored &&
      (stored.value === "granted" || stored.value === "denied") &&
      typeof stored.savedAt === "number" &&
      Date.now() - stored.savedAt < maxAgeMs
    ) {
      return stored.value;
    }
  } catch {
    // Blocked or corrupt storage: fall back to the in-memory choice.
  }

  return memoryConsent ?? "unset";
}

export function getServerConsent(): ConsentState {
  return "loading";
}

export function getSettingsOpen() {
  return isSettingsOpen;
}

export function getServerSettingsOpen() {
  return false;
}

export function openConsentSettings() {
  isSettingsOpen = true;
  notify();
}

function deleteTrackingCookies() {
  const hostParts = window.location.hostname.split(".");
  const domains = hostParts.map((_, index) => hostParts.slice(index).join("."));

  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];

    if (!trackingCookiePattern.test(name)) continue;

    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    }
  }
}

export function saveConsent(value: Consent) {
  const wasGranted = getConsent() === "granted";

  memoryConsent = value;
  isSettingsOpen = false;

  try {
    window.localStorage.setItem(storageKey, JSON.stringify({ value, savedAt: Date.now() }));
  } catch {
    // The in-memory choice still applies.
  }

  if (value === "denied") {
    deleteTrackingCookies();

    if (wasGranted) {
      // A script that is already running can only be stopped by reloading the page.
      window.location.reload();
      return;
    }
  }

  notify();
}
