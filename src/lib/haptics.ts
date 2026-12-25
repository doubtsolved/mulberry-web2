/**
 * Lightweight tactile haptic feedback helper using the Web Vibration API.
 * Silently no-ops on unsupported desktop browsers or when reduced motion is preferred.
 */
export function triggerHaptic(pattern: 'light' | 'medium' | 'success' = 'light'): void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof navigator.vibrate !== 'function') return;

  try {
    if (pattern === 'success') {
      navigator.vibrate([10, 32, 16]);
    } else if (pattern === 'medium') {
      navigator.vibrate(14);
    } else {
      navigator.vibrate(8);
    }
  } catch {
    // Ignore vibration permission denials silently
  }
}
