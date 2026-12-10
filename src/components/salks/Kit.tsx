// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from 'react';
import { SalksMark } from './SalksMark';
import { KitTheme } from './KitTheme';
import { KitMenu } from './KitMenu';
import { LangSwitch } from './LangSwitch';
import { legalList, type LegalLang } from './legal';

/* ─────────────────────────────────────────────────────────────────────
   Gabarit des vitrines Salks. : chaque site est une « salle » du même bâtiment.
   Même en-tête « X by Salks. », même pied de page ; seule la teinte change.
   Mise en forme : kit.css. Animations au défilement : KitEffects.tsx.
   ───────────────────────────────────────────────────────────────────── */

export type SiteKey = 'calliope' | 'kern' | 'hermes' | 'mnemosyne' | 'myschool' | 'don';

/** Teinte de chaque site (oklch), posée dans :root{--sk-hue}. */
export const HUES: Record<SiteKey, number> = { calliope: 128, kern: 50, hermes: 238, mnemosyne: 350, myschool: 192, don: 22 };

export const SALKS_LINKS = {
  portfolio: 'https://salks.me',
  github: 'https://github.com/SalksCore',
  earthquest: 'https://github.com/EarthQuestMc',
  don: 'https://don.salks.me',
  email: 'salks.pro@gmail.com',
};

/** Les projets en ligne, dans l'ordre du pied de page. */
export const PROJECTS: { key: SiteKey; name: string; href: string }[] = [
  { key: 'calliope', name: 'Calliope', href: 'https://calliope.salks.me' },
  { key: 'hermes', name: 'Hermès', href: 'https://hermes.salks.me' },
  { key: 'mnemosyne', name: 'Mnémosyne', href: 'https://mnemo.salks.me' },
  { key: 'myschool', name: 'MySchool', href: 'https://myschool.salks.me' },
  { key: 'kern', name: 'Kern', href: 'https://kern.salks.me' },
];

const acc = (hue: number) => `oklch(0.78 0.15 ${hue})`;

/** Le pictogramme de chaque site (32 × 32, couleur = currentColor). */
export function Glyph({ site, className = 'gl' }: { site: SiteKey; className?: string }) {
  const common = { className, viewBox: '0 0 32 32', 'aria-hidden': true } as const;
  switch (site) {
    case 'calliope':
      return <svg {...common}><path fill="currentColor" d="M16 2 26 14 16 30 6 14Z" /><path stroke="var(--bg)" strokeWidth="2" d="M16 30V17" /><circle cx="16" cy="14.5" r="2.6" fill="var(--bg)" /></svg>;
    case 'kern':
      return <svg {...common}><path fill="currentColor" d="M3 9h22c0 4.5-3 7-7.5 7H17v5h5v5H8v-5h5v-5h-1C7 16 3 13.5 3 9Z" /><path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M27 4l-2 3M30 9h-3M29 14l-2-1" /></svg>;
    case 'hermes':
      return <svg {...common}><path fill="currentColor" d="M3 24c8 0 13-5 17-13 2-4 5-7 9-8-1 6-3 10-7 12 2.6 0 4.6-.7 6.6-2-1.8 3.8-5.4 6-9.6 6.4 1.8.8 3.8.9 5.8.2C21.6 23 17 24.6 12 24.6 8.6 25 5.4 25 3 24Z" /></svg>;
    case 'mnemosyne':
      return <svg {...common}><circle cx="12" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="3.4" /><circle cx="20" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="3.4" opacity=".55" /></svg>;
    case 'myschool':
      return <svg {...common}><rect x="9" y="3" width="18" height="22" rx="3" fill="currentColor" opacity=".45" /><rect x="5" y="7" width="18" height="22" rx="3" fill="currentColor" /><path stroke="var(--bg)" strokeWidth="2.2" strokeLinecap="round" d="M9 13h6M9 18h10M9 22h8" /></svg>;
    case 'don':
      return <svg {...common}><ellipse cx="16" cy="22" rx="11" ry="4.5" fill="currentColor" opacity=".45" /><ellipse cx="16" cy="17" rx="11" ry="4.5" fill="currentColor" opacity=".7" /><ellipse cx="16" cy="12" rx="11" ry="4.5" fill="currentColor" /></svg>;
  }
}

const TEXT = {
  fr: {
    skip: 'Aller au contenu', home: (n: string) => `${n}, accueil`, by: 'by Salks., voir les autres projets', menu: 'Ouvrir le menu',
    maintained: (n: string) => `${n} est géré et maintenu par`, tagline: 'Des outils gratuits, développés au lycée et publiés en open source.',
    others: 'Voir les autres projets de Salks.', motto: 'Ensemble, construisons quelque chose de grand.', projects: 'Projets',
    donate: 'Faire un don', legal: 'Informations légales', 
  },
  en: {
    skip: 'Skip to content', home: (n: string) => `${n}, home`, by: 'by Salks., see the other projects', menu: 'Open the menu',
    maintained: (n: string) => `${n} is built and maintained by`, tagline: 'Free tools, built in high school and published as open source.',
    others: 'See the other projects by Salks.', motto: 'Together, let’s build something great.', projects: 'Projects',
    donate: 'Donate', legal: 'Legal information', 
  },
};

export type NavItem = { href: string; label: string };

/** « X by Salks. » : pictogramme, nom du site, puis la signature. */
export function Lockup({ site, name, home, lang = 'fr', link = true }: { site: SiteKey; name: string; home: string; lang?: LegalLang; link?: boolean }) {
  const t = TEXT[lang];
  return (
    <div className="lockup">
      <a className="brand" href={home} aria-label={t.home(name)}><Glyph site={site} />{name}</a>
      {link
        ? <a className="by" href={`${SALKS_LINKS.portfolio}/${lang}/projets`} aria-label={t.by}>by <SalksMark /></a>
        : <span className="by">by <SalksMark /></span>}
    </div>
  );
}

/** En-tête commun : lien d'évitement, barre de progression, lockup, navigation, outils, thème, menu mobile, action. */
export function KitHeader({ site, name, home, nav = [], cta, lang = 'fr', bilingual = false, notice, tools, themeKey }: {
  site: SiteKey;
  name: string;
  home: string;
  nav?: NavItem[];
  cta?: NavItem;
  lang?: LegalLang;
  /** Site bilingue (/fr, /en) : affiche la bascule FR / EN */
  bilingual?: boolean;
  /** Bandeau au-dessus de l'en-tête (ex. « Hermès est maintenant open source ») */
  notice?: ReactNode;
  /** Boutons propres au site, avant le choix de thème */
  tools?: ReactNode;
  /** Clé du thème dans le navigateur, si le site en avait une à lui (ex. calliope-theme) */
  themeKey?: string;
}) {
  const t = TEXT[lang];
  return (
    <>
      <a className="skip" href="#contenu">{t.skip}</a>
      <div className="prog" aria-hidden="true" />
      {notice && <div className="notice"><div className="c">{notice}</div></div>}
      <header className="top">
        <div className="c nav">
          <Lockup site={site} name={name} home={home} lang={lang} />
          {nav.length > 0 && (
            <ul id="menu">
              {nav.map((n) => <li key={n.href + n.label}><a href={n.href}>{n.label}</a></li>)}
            </ul>
          )}
          <div className="tools tb">
            {tools}
            {bilingual && <LangSwitch lang={lang} className="lang" />}
            <KitTheme lang={lang} storageKey={themeKey} />
          </div>
          {nav.length > 0 && <KitMenu label={t.menu} />}
          {cta && <a className="btn p" href={cta.href}>{cta.label}</a>}
        </div>
      </header>
    </>
  );
}

/** Pied de page commun : crédit Salks., colonnes, puis © et pages légales. */
export function KitFooter({ site, name, home, lang = 'fr', links = [], legalBase = '/legal', extraLegal = [] }: {
  site: SiteKey;
  name: string;
  home: string;
  lang?: LegalLang;
  links?: NavItem[];
  legalBase?: string;
  extraLegal?: Parameters<typeof legalList>[1];
}) {
  const t = TEXT[lang];
  const others = PROJECTS.filter((p) => p.key !== site);
  const legal = legalList(lang, extraLegal);
  return (
    <footer>
      <div className="c">
        <div className="credit">
          <div>
            <p>{t.maintained(name)} <a href={SALKS_LINKS.portfolio} aria-label="Salks."><SalksMark /></a></p>
            <small>{t.tagline}</small>
            <div className="dots" aria-hidden="true">
              {PROJECTS.map((p) => <span key={p.key} style={{ background: acc(HUES[p.key]) }} title={p.name} />)}
            </div>
          </div>
          <a className="btn s" href={`${SALKS_LINKS.portfolio}/${lang}/projets`}>{t.others} <span aria-hidden="true">→</span></a>
        </div>
        <div className="fg">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Lockup site={site} name={name} home={home} lang={lang} link={false} />
            <p className="motto">{t.motto}</p>
          </div>
          <div>
            <h3>{name}</h3>
            <ul>{links.map((l) => <li key={l.href + l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
          <div>
            <h3>{t.projects}</h3>
            <ul>{others.map((p) => <li key={p.key}><a href={p.href}>{p.name}</a></li>)}</ul>
          </div>
          <div>
            <h3>Salks.</h3>
            <ul>
              <li><a href={SALKS_LINKS.portfolio}>Portfolio</a></li>
              <li><a href={SALKS_LINKS.github}>GitHub</a></li>
              <li><a href={SALKS_LINKS.earthquest}>EarthQuest</a></li>
              {site !== 'don' && <li><a href={SALKS_LINKS.don}>{t.donate}</a></li>}
              <li><a href={`mailto:${SALKS_LINKS.email}`}>{SALKS_LINKS.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} Salks. · {name}<b>.</b></span>
          <nav aria-label={t.legal}>
            {legal.map((p, i) => <span key={p.doc}>{i > 0 && ' · '}<a href={`${legalBase}/${p.path}`}>{p.title}</a></span>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}

/**
 * Titre du héros qui apparaît mot par mot : le texte est découpé côté serveur,
 * chaque mot reçoit son délai. Les éléments (ex. <span className="hl">) gardent leur forme.
 */
export function SplitTitle({ children, id = 'h1' }: { children: ReactNode; id?: string }) {
  let i = 0;
  const delay = () => `${(i++ * 0.05).toFixed(2)}s`;
  const out: ReactNode[] = [];
  Children.forEach(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      String(child).split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) out.push(' ');
        else out.push(<span key={out.length} className="w" style={{ animationDelay: delay() }}>{w}</span>);
      });
    } else if (isValidElement(child)) {
      const el = child as ReactElement<{ className?: string; style?: CSSProperties }>;
      out.push(cloneElement(el, { key: out.length, className: `${el.props.className ?? ''} w`.trim(), style: { ...el.props.style, animationDelay: delay() } }));
    }
  });
  return <h1 id={id}>{out}</h1>;
}
