import { businessInfo } from '../data/turnkeyData';

/**
 * Builds a standard mailto URL so mobile mail apps and desktop clients open directly.
 */
export function buildMailtoHref(subject, body) {
  return `mailto:${businessInfo.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export function buildDirectEmailHref(subject, body) {
  return buildMailtoHref(subject, body);
}
