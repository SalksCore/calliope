"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_DESIGN, PALETTE, resolveDesign, type Design } from "@/lib/design";
import { exampleDissert, exampleEL, exampleTableau } from "@/lib/fiche";
import { TEMPLATE_LIST, type TemplateKey } from "@/lib/templates";
import { PdfPreview } from "./editor/PdfPreview";

type Ex = "el" | "dissert" | "tableau";

/**
 * Les vrais modèles, appliqués à une fiche d'exemple : c'est le PDF lui-même,
 * dessiné par le même code que le téléchargement. Il ne se charge qu'à l'approche de la section.
 */
export function Models() {
  const [design, setDesign] = useState<Design>(DEFAULT_DESIGN);
  const [ex, setEx] = useState<Ex>("el");
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const fiche = useMemo(() => (ex === "el" ? exampleEL() : ex === "dissert" ? exampleDissert() : exampleTableau()), [ex]);
  const template = useMemo(() => resolveDesign(design), [design]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="models r" ref={box}>
      <div className="models-side">
        <div className="seg" role="group" aria-label="Fiche d'exemple">
          <button type="button" aria-pressed={ex === "el"} onClick={() => setEx("el")}>Linéaire</button>
          <button type="button" aria-pressed={ex === "dissert"} onClick={() => setEx("dissert")}>Dissertation</button>
          <button type="button" aria-pressed={ex === "tableau"} onClick={() => setEx("tableau")}>Tableau</button>
        </div>
        <ul className="tpl-list" role="group" aria-label="Modèle">
          {TEMPLATE_LIST.map((t) => (
            <li key={t.key}>
              <button type="button" aria-pressed={design.template === t.key} onClick={() => setDesign({ ...DEFAULT_DESIGN, template: t.key as TemplateKey })}>
                <i style={{ background: `rgb(${t.bar.join(" ")})` }} aria-hidden="true" />
                <b>{t.name}</b>
                <span>{t.description}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="swatches" role="group" aria-label="Couleur">
          {PALETTE.map((c) => (
            <button key={c.hex} type="button" className="sw" style={{ background: c.hex }} title={c.name} aria-label={c.name}
              aria-pressed={design.color === c.hex} onClick={() => setDesign((d) => ({ ...d, color: c.hex }))} />
          ))}
        </div>
        <p className="models-note">Police, taille, espacement et bandeau se règlent aussi dans l&apos;éditeur.</p>
        <Link className="btn p" href="/fiches/">Essayer avec mon texte</Link>
      </div>
      <div className="models-stage">
        {seen ? <PdfPreview fiche={fiche} template={template} asTable={ex === "tableau"} /> : <div className="pdf-ph" />}
      </div>
    </div>
  );
}
