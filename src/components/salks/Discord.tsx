// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
import type { CSSProperties, ReactNode } from 'react';

/*
 * Messages Discord simulés (Components V2), pour montrer les bots tels qu'ils écrivent :
 * même mise en page que dans Discord (avatar, badge APP, conteneur à liseré, sous-texte,
 * galerie d'image, boutons). Styles : discord.css. Les images sont les vrais rendus des bots,
 * générés avec des données fictives.
 */

type ButtonStyle = 'primary' | 'secondary' | 'success' | 'danger' | 'link';

/** Fenêtre de conversation : en-tête (salon ou MP) puis les messages. */
export function DcWindow({ title, dm = false, children, className = '', style }: { title: string; dm?: boolean; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`dc ${className}`.trim()} style={style}>
      <div className="dc-head">
        <span className="dc-hash" aria-hidden="true">{dm ? '@' : '#'}</span>
        <b>{title}</b>
      </div>
      <div className="dc-feed">{children}</div>
    </div>
  );
}

/** Un message : avatar (image ou lettre), nom, badge APP, heure. */
export function DcMessage({ name, avatar, avatarBg, app = true, time, children, compact = false }: {
  name: string;
  avatar?: string;
  avatarBg?: string;
  app?: boolean;
  time: string;
  children: ReactNode;
  /** Suite d'un message du même auteur : sans avatar ni nom */
  compact?: boolean;
}) {
  return (
    <div className={`dc-msg${compact ? ' compact' : ''}`}>
      {!compact && (
        avatar && avatar.length > 2
          // eslint-disable-next-line @next/next/no-img-element
          ? <img className="dc-av" src={avatar} alt="" width={40} height={40} />
          : <span className="dc-av" style={{ background: avatarBg }} aria-hidden="true">{avatar ?? name[0]}</span>
      )}
      <div className="dc-body">
        {!compact && (
          <div className="dc-name">
            <b>{name}</b>
            {app && <span className="dc-app">APP</span>}
            <time>{time}</time>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

/** Conteneur Components V2, avec sa couleur d'accent à gauche. */
export function DcContainer({ accent, children }: { accent?: string; children: ReactNode }) {
  return <div className="dc-box" style={accent ? { borderLeftColor: accent } : undefined}>{children}</div>;
}

export const DcTitle = ({ children }: { children: ReactNode }) => <p className="dc-h2">{children}</p>;
export const DcText = ({ children }: { children: ReactNode }) => <p className="dc-p">{children}</p>;
export const DcSub = ({ children }: { children: ReactNode }) => <p className="dc-sub">{children}</p>;
export const DcSep = ({ line = true }: { line?: boolean }) => <hr className={`dc-sep${line ? '' : ' blank'}`} />;
export const DcMention = ({ children }: { children: ReactNode }) => <span className="dc-mention">{children}</span>;

/** Image jointe (galerie d'un seul élément). */
export function DcImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="dc-img" src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}

/** Rangée de boutons. */
export function DcButtons({ items }: { items: { label: string; emoji?: string; style?: ButtonStyle }[] }) {
  return (
    <div className="dc-row">
      {items.map((b) => (
        <span key={b.label} className={`dc-btn ${b.style ?? 'secondary'}`}>
          {b.emoji && <span aria-hidden="true">{b.emoji}</span>}{b.label}
          {b.style === 'link' && <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M15 3h6v6h-2V6.4l-8.3 8.3-1.4-1.4L17.6 5H15V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z" /></svg>}
        </span>
      ))}
    </div>
  );
}

/** Champ de saisie (bas de la fenêtre), purement décoratif. */
export function DcInput({ placeholder }: { placeholder: string }) {
  return <div className="dc-input" aria-hidden="true">{placeholder}</div>;
}
