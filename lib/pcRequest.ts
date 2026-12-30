// Hands the pc-builder choices to the contact form through sessionStorage instead
// of the URL, so they don't end up in server logs or with analytics tools.
export type PcRequest = {
  budget: string;
  useCase: string;
  notes: string;
  wantsPaymentLink: boolean;
};

const storageKey = "ladeco-pc-request";
// Used when sessionStorage is unavailable; survives navigation within the site.
let memoryRequest: string | null = null;

export function savePcRequest(request: PcRequest) {
  memoryRequest = JSON.stringify(request);

  try {
    window.sessionStorage.setItem(storageKey, memoryRequest);
  } catch {
    // The in-memory copy still works.
  }
}

// Returns the raw string so it can be used as a stable useSyncExternalStore snapshot.
export function getStoredPcRequest(): string | null {
  try {
    return window.sessionStorage.getItem(storageKey) ?? memoryRequest;
  } catch {
    return memoryRequest;
  }
}

export function clearPcRequest() {
  memoryRequest = null;

  try {
    window.sessionStorage.removeItem(storageKey);
  } catch {
    // Nothing stored.
  }
}

export function parsePcRequest(stored: string | null): PcRequest | null {
  if (!stored) return null;

  try {
    const value = JSON.parse(stored) as Partial<PcRequest> | null;
    if (!value) return null;

    return {
      budget: String(value.budget ?? ""),
      useCase: String(value.useCase ?? ""),
      notes: String(value.notes ?? ""),
      wantsPaymentLink: value.wantsPaymentLink === true,
    };
  } catch {
    return null;
  }
}
