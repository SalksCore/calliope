// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
import type { ReactNode } from 'react';
import { formatDate, getLegalDoc, type LocalLegal, LEGAL_LABELS, legalList, renderMarkdown, type LegalDocKey, type LegalLang } from './legal';

/*
 * Pages légales des vitrines, dans la DA du kit (kit.css : .page, .prose, .legal-cards).
 * Le contenu vient d'Olympe (édité dans le panel), avec la copie locale en secours : voir legal.ts.
 */
type Common = { site: string; siteName: string; lang?: LegalLang; base?: string; extra?: LegalDocKey[] };

function Cards({ lang, base, current, extra }: { lang: LegalLang; base: string; current?: string; extra?: LegalDocKey[] }) {
  return (
    <nav className="legal-cards" aria-label={LEGAL_LABELS[lang].nav}>
      {legalList(lang, extra).filter((p) => p.doc !== current).map((p) => (
        <a key={p.doc} href={`${base}/${p.path}`}>
          <b>{p.title}</b>
          <small>{p.summary}</small>
        </a>
      ))}
    </nav>
  );
}

/** /legal : le sommaire. */
export function KitLegalHub({ siteName, lang = 'fr', base = '/legal', extra, intro }: Common & { intro?: string }) {
  const l = LEGAL_LABELS[lang];
  return (
    <main id="contenu" className="page legal-page">
      <div className="c">
        <article className="prose">
          <span className="tag">{siteName}</span>
          <h1>{l.hub}</h1>
          <div dangerouslySetInnerHTML={{ __html: renderMarkdown(intro ?? l.intro(siteName)) }} />
          <Cards lang={lang} base={base} extra={extra} />
        </article>
      </div>
    </main>
  );
}

/** /legal/<document>. Renvoie null si le document n'existe pas (le site affiche alors sa 404). */
export async function KitLegalDoc({ site, siteName, doc, lang = 'fr', base = '/legal', extra, addenda, children }: Common & {
  doc: LegalDocKey;
  /** Compléments propres au produit, par document et par langue */
  addenda?: Partial<Record<LegalDocKey, Partial<Record<LegalLang, LocalLegal>>>>;
  /** Complément en JSX, affiché après le document */
  children?: ReactNode;
}) {
  const data = await getLegalDoc(site, siteName, doc, lang, addenda?.[doc]?.[lang] ?? addenda?.[doc]?.fr ?? '');
  if (!data) return null;
  const l = LEGAL_LABELS[lang];
  return (
    <main id="contenu" className="page legal-page">
      <div className="c">
        <article className="prose">
          <p className="crumb"><a href={base}>{l.hub}</a> · {siteName}</p>
          <h1>{data.title}</h1>
          <span className="pill updated">{l.updated} · {formatDate(data.updated, lang)}</span>
          <div dangerouslySetInnerHTML={{ __html: data.html }} />
          {children}
          <Cards lang={lang} base={base} current={doc} extra={extra} />
        </article>
      </div>
    </main>
  );
}
