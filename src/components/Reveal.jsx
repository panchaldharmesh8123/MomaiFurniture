import React, { useEffect, useRef, useState } from 'react';

/**
 * Fast, responsive scroll-triggered reveal with pre-viewport margin so fast scrolling never lags.
 */
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cappedDelay = Math.min(delay, 160);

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
