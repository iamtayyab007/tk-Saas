// Ensure server runtime does not expose a broken localStorage implementation.
// Some dependencies or environments may attach a stubbed localStorage to globalThis
// without the Storage API methods, which breaks Next's dev overlay during SSR.

// This file is safe to import from server-only contexts.
if (typeof window === 'undefined') {
  const ls: any = (globalThis as any).localStorage;

  // If localStorage exists but doesn't implement Storage API, remove it.
  const hasBrokenLocalStorage = typeof ls !== 'undefined' && typeof ls.getItem !== 'function';

  if (hasBrokenLocalStorage) {
    try {
      // Prefer deleting so feature detection falls back to defaults.
      delete (globalThis as any).localStorage;
    } catch {
      (globalThis as any).localStorage = undefined;
    }
  }
}