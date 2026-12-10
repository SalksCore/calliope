// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
'use client';

import { THEME_KEY } from './theme';

/** Bouton soleil / lune : bascule data-theme sur <html>, mémorisé sous la même clé qu'avant (salks-theme). */
export function KitTheme({ lang = 'fr', storageKey }: { lang?: 'fr' | 'en'; storageKey?: string }) {
  const label = lang === 'en' ? 'Switch theme' : 'Changer de thème';
  const toggle = () => {
    const root = document.documentElement;
    const now = root.dataset.theme || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    const next = now === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem(storageKey || THEME_KEY, next); } catch { /* stockage refusé */ }
  };
  return (
    <button className="icon-btn" type="button" onClick={toggle} aria-label={label} title={label}>
      <svg className="sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
      <svg className="moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
    </button>
  );
}
