// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
'use client';

import { useEffect, useState } from 'react';

/** Bouton du menu mobile : ouvre la liste #menu de l'en-tête, la referme au clic sur un lien. */
export function KitMenu({ label }: { label: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const menu = document.getElementById('menu');
    if (!menu) return;
    menu.classList.toggle('open', open);
    const close = (e: MouseEvent) => { if ((e.target as HTMLElement).tagName === 'A') setOpen(false); };
    menu.addEventListener('click', close);
    return () => menu.removeEventListener('click', close);
  }, [open]);
  return (
    <button className="icon-btn menu" type="button" aria-label={label} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    </button>
  );
}
