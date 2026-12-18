import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * Subtle floating notification shown when Call or Email links are clicked.
 */
export default function ContactToast() {
  const [message, setMessage] = useState(null);

  useEffect(() => {
    let timer;
    const onToast = (e) => {
      setMessage(e.detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 3200);
    };
    window.addEventListener('momai-toast', onToast);
    return () => {
      window.removeEventListener('momai-toast', onToast);
      clearTimeout(timer);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 z-50 bg-navy-900 text-white px-4 py-2.5 rounded-xl shadow-soft-lg border border-navy-700 text-xs font-medium flex items-center gap-2 animate-modal-in"
    >
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
