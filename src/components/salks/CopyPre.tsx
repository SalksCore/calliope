// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
'use client';

import { useRef, useState, type ReactNode } from 'react';

/** Bloc de code avec bouton « Copier ». */
export function CopyPre({ children, lang = 'fr' }: { children: ReactNode; lang?: 'fr' | 'en' }) {
  const ref = useRef<HTMLPreElement>(null);
  const L = lang === 'en' ? ['Copy', 'Copied', 'Copy failed'] : ['Copier', 'Copié', 'Copie impossible'];
  const [label, setLabel] = useState(L[0]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(ref.current?.querySelector('code')?.textContent ?? ''); setLabel(L[1]); } catch { setLabel(L[2]); }
    setTimeout(() => setLabel(L[0]), 1600);
  };
  return <pre ref={ref}>{children}<button className="copy" type="button" onClick={copy}>{label}</button></pre>;
}
