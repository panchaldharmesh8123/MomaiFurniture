import { businessInfo } from '../data/turnkeyData';

/**
 * Builds a standard native mailto URL with pre-filled subject and body.
 */
export function buildMailtoHref(subject, body) {
  return `mailto:${businessInfo.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Returns true on mobile browsers where mailto: natively launches the mail app.
 */
export function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/**
 * Opens the user's mail client directly:
 * - Mobile: native mailto: (Apple Mail / Gmail app)
 * - Desktop: Gmail web compose with To, Subject, and Body pre-filled
 */
export function buildDirectEmailHref(subject, body) {
  if (isMobileDevice()) {
    return buildMailtoHref(subject, body);
  }
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    businessInfo.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
