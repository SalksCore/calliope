// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/*
 * Animations des vitrines (port de kit.js) : apparitions .r, compteurs [data-count],
 * barres [data-w], scènes collantes .sc, progression .prog, parcours .flow,
 * parallaxe [data-par], texte tapé [data-type], cycles [data-cycle], sommaire de doc #dtoc.
 * Ne touche qu'aux classes, styles et au texte des éléments [data-type] (rendus vides).
 * À placer une fois dans le layout.
 */
export function KitEffects() {
  const path = usePathname();
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T & HTMLElement>(s);
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T & HTMLElement>(s)];
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const cleanup: (() => void)[] = [];

    const fmt = (v: number, d: number) => v.toFixed(d).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const count = (el: HTMLElement) => {
      const t = +(el.dataset.count ?? 0), d = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
      if (reduce || t === 0) return;
      const t0 = performance.now();
      const f = (n: number) => { const k = Math.min((n - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(t * e, d) + suf; if (k < 1) requestAnimationFrame(f); };
      f(t0);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      $$('[data-count]', el).forEach(count);
      $$('[data-w]', el).forEach((i) => { i.style.width = i.dataset.w ?? ''; });
      io.unobserve(el);
    }), { threshold: 0.15 });
    $$('.r').forEach((el) => io.observe(el));
    cleanup.push(() => io.disconnect());

    // scènes collantes : le défilement change l'écran
    $$('.sc').forEach((sc) => {
      const dev = $('.dev', sc); if (!dev) return;
      const steps = $$('.step', sc), scr = $$('.scr', dev), dn = $$('.dots-nav i', sc);
      const so = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const target = e.target as HTMLElement, i = +(target.dataset.i ?? 0);
        steps.forEach((s) => s.classList.toggle('on', s === target));
        scr.forEach((s, k) => s.classList.toggle('on', k === i));
        dn.forEach((d, k) => d.classList.toggle('on', k === i));
        dev.classList.toggle('wide', target.dataset.wide === '1');
      }), { rootMargin: '-45% 0px -45% 0px' });
      steps.forEach((s) => so.observe(s));
      cleanup.push(() => so.disconnect());
    });

    // progression, parcours tracé, parallaxe
    const bar = $('.prog'), flows = $$('.flow'), par = $$('[data-par]');
    let tick = false;
    const onScroll = () => {
      tick = false;
      const h = root.scrollHeight - innerHeight, k = h > 0 ? scrollY / h : 0;
      if (bar) bar.style.transform = `scaleX(${k})`;
      flows.forEach((f) => {
        const r = f.getBoundingClientRect();
        const p = reduce ? 1 : Math.min(Math.max((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0), 1);
        f.style.setProperty('--p', p.toFixed(3));
        const items = $$(':scope > div:not(.line)', f);
        items.forEach((d, i) => d.classList.toggle('lit', p >= i / Math.max(items.length - 1, 1) - 0.02));
      });
      if (!reduce) par.forEach((el) => {
        const r = el.getBoundingClientRect(), c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.translate = `0 ${(c * +(el.dataset.par ?? 0)).toFixed(1)}px`;
      });
    };
    const onEvt = () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } };
    addEventListener('scroll', onEvt, { passive: true });
    addEventListener('resize', onScroll);
    onScroll();
    cleanup.push(() => { removeEventListener('scroll', onEvt); removeEventListener('resize', onScroll); });

    // documentation : sommaire actif et recherche
    const toc = $('#dtoc');
    if (toc) {
      const links = $$<HTMLAnchorElement>('a', toc), map = new Map(links.map((a) => [a.getAttribute('href')!.slice(1), a]));
      const ho = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove('on'));
        map.get(e.target.id)?.classList.add('on');
      }), { rootMargin: '-20% 0px -70% 0px' });
      $$('#dbody h2[id]').forEach((h) => ho.observe(h));
      cleanup.push(() => ho.disconnect());
      const q = $<HTMLInputElement>('#dq');
      if (q) {
        const onInput = () => {
          const v = q.value.trim().toLowerCase();
          $$(':scope > li', toc).forEach((li) => {
            const id = li.querySelector('a')?.getAttribute('href')?.slice(1) ?? '';
            let txt = li.textContent?.toLowerCase() ?? '';
            let n = document.getElementById(id)?.nextElementSibling;
            while (n && n.tagName !== 'H2') { txt += ' ' + (n.textContent ?? '').toLowerCase(); n = n.nextElementSibling; }
            li.classList.toggle('hide', v.length > 1 && !txt.includes(v));
          });
        };
        q.addEventListener('input', onInput);
        cleanup.push(() => q.removeEventListener('input', onInput));
      }
    }

    // texte tapé en boucle (l'élément est rendu vide, le texte est dans data-type)
    const timers: number[] = [];
    $$('[data-type]').forEach((el) => {
      const full = el.dataset.type ?? '';
      if (reduce) { el.textContent = full; return; }
      let i = 0;
      const go = () => {
        el.textContent = full.slice(0, i);
        el.classList.add('typing');
        if (i++ < full.length) timers.push(window.setTimeout(go, 38 + Math.random() * 50));
        else timers.push(window.setTimeout(() => { i = 0; go(); }, 4200));
      };
      const o = new IntersectionObserver((es) => { if (es[0].isIntersecting) { go(); o.disconnect(); } });
      o.observe(el);
      cleanup.push(() => o.disconnect());
    });
    $$('[data-cycle]').forEach((box) => {
      const items = $$(':scope > *', box);
      if (items.length < 2 || reduce) return;
      let k = 0;
      items.forEach((x, i) => x.classList.toggle('on', i === 0));
      timers.push(window.setInterval(() => { k = (k + 1) % items.length; items.forEach((x, i) => x.classList.toggle('on', i === k)); }, +(box.dataset.cycle || 2600)));
    });
    cleanup.push(() => timers.forEach((t) => { clearTimeout(t); clearInterval(t); }));

    return () => cleanup.forEach((f) => f());
  }, [path]);
  return null;
}
