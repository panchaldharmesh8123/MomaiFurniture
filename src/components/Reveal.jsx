import React, { useEffect, useRef, useState } from 'react';

/**
 * Responsive scroll-triggered reveal with fallback checks on mount, scroll, and hash navigation
 * so elements below navbar anchor targets never stay stuck at opacity: 0.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 280) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || checkVisible()) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '260px 0px 260px 0px' }
    );

    observer.observe(el);

    const onScrollOrHash = () => {
      if (checkVisible()) {
        observer.disconnect();
      }
    };

    window.addEventListener('scroll', onScrollOrHash, { passive: true });
    window.addEventListener('hashchange', onScrollOrHash);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrHash);
      window.removeEventListener('hashchange', onScrollOrHash);
    };
  }, []);

  const cappedDelay = Math.min(delay, 120);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${cappedDelay}ms` }}
      className={`reveal-base ${visible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
