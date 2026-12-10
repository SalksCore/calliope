"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { titleOf } from "@/lib/blocks";
import { DEFAULT_DESIGN, PALETTE, readDesign, resolveDesign, type Design } from "@/lib/design";
import { saveFile } from "@/lib/download";
import {
  MODE_LABEL, exampleDissert, exampleEL, exampleTableau, newDissert, newEL, newTableau, normalize, toTableau, type Fiche,
} from "@/lib/fiche";
import { TEMPLATE_LIST, type TemplateKey } from "@/lib/templates";
import { DissertForm, ElForm, TableauForm } from "./Forms";
import { PdfPreview } from "./PdfPreview";

/* Clés du navigateur : inchangées, pour que personne ne perde ses fiches. */
const KEY = "calliope.fiches.v1";
const PREF = "calliope.prefs.v1";

type Format = "fiche" | "tableau";

/** Part des champs remplis (hors identifiants et photo), pour la jauge. */
function filled(f: Fiche) {
  let all = 0, ok = 0;
  const walk = (v: unknown, k = "") => {
    if (["id", "mode", "photo", "source", "updatedAt", "photoW", "photoH"].includes(k)) return;
    if (typeof v === "string") { all++; if (v.trim()) ok++; }
    else if (Array.isArray(v)) v.forEach((x) => walk(x));
    else if (v && typeof v === "object") for (const [kk, vv] of Object.entries(v)) walk(vv, kk);
  };
  walk(f);
  return all ? Math.round((ok / all) * 100) : 0;
}

export function Studio() {
  const [ready, setReady] = useState(false);
  const [fiches, setFiches] = useState<Record<string, Fiche>>({});
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [design, setDesign] = useState<Design>(DEFAULT_DESIGN);
  const [format, setFormat] = useState<Format>("fiche");
  const [tab, setTab] = useState<"edit" | "prev">("edit");
  const [showDesign, setShowDesign] = useState(false);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState<"pdf" | "docx" | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [storageOk, setStorageOk] = useState(true);
  const [toast, setToast] = useState<{ text: string; err?: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const say = useCallback((text: string, err = false) => {
    setToast({ text, err });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4500);
  }, []);

  /* Chargement depuis le navigateur (jamais côté serveur). */
  useEffect(() => {
    let loaded: Record<string, Fiche> = {};
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) for (const v of Object.values(JSON.parse(raw) as Record<string, unknown>)) { const f = normalize(v); if (f) loaded[f.id] = f; }
      const p = JSON.parse(localStorage.getItem(PREF) || "{}");
      setDesign(readDesign(p));
      if (p.format === "tableau") setFormat("tableau");
    } catch { setStorageOk(false); loaded = {}; }
    const hash = decodeURIComponent(location.hash.slice(1));
    let open: string | null = null;
    const make = { el: newEL, dissert: newDissert, tableau: newTableau } as const;
    if (hash in make) { const f = make[hash as keyof typeof make](); loaded[f.id] = f; open = f.id; }
    else if (hash && loaded[hash]) open = hash;
    else open = Object.values(loaded).sort((a, b) => b.updatedAt - a.updatedAt)[0]?.id ?? null;
    setFiches(loaded); setCurrentId(open); setReady(true);
  }, []);

  /* Sauvegarde locale, un peu après la dernière frappe. */
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(fiches)); setStorageOk(true); }
      catch { setStorageOk(false); }
    }, 350);
    return () => clearTimeout(t);
  }, [fiches, ready]);

  /* Préférences : le design et le format, gardés à côté des fiches. */
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(PREF, JSON.stringify({ ...design, format })); } catch { /* ignoré */ }
  }, [design, format, ready]);

  useEffect(() => {
    if (!ready) return;
    try { history.replaceState(null, "", currentId ? `#${currentId}` : location.pathname); } catch { /* ignoré */ }
  }, [currentId, ready]);

  const current = currentId ? fiches[currentId] : undefined;
  const deferred = useDeferredValue(current);
  const template = useMemo(() => resolveDesign(design), [design]);
  const asTable = !!current && (current.mode === "tableau" || format === "tableau");

  const edit = useCallback(<F extends Fiche>(fn: (d: F) => void) => {
    setFiches((all) => {
      if (!currentId || !all[currentId]) return all;
      const draft = structuredClone(all[currentId]) as F;
      fn(draft);
      draft.updatedAt = Date.now();
      return { ...all, [currentId]: draft };
    });
  }, [currentId]);

  const open = (id: string | null) => { setCurrentId(id); setConfirmDelete(false); setTab("edit"); window.scrollTo({ top: 0 }); };
  const create = (f: Fiche) => { setFiches((all) => ({ ...all, [f.id]: f })); open(f.id); };
  const remove = (id: string) => {
    setFiches((all) => { const next = { ...all }; delete next[id]; return next; });
    open(null); say("Fiche supprimée.");
  };
  const makeTable = () => {
    if (!current) return;
    create(toTableau(current));
    say("Tableau d'explicitation créé. Ta fiche d'origine n'a pas changé.");
  };
  const tune = (patch: Partial<Design>) => setDesign((d) => ({ ...d, ...patch }));

  const doExport = async (kind: "pdf" | "docx") => {
    if (!current) return;
    setBusy(kind);
    try {
      const out = kind === "pdf"
        ? await (await import("@/lib/pdf")).ficheToPDF(current, template, asTable)
        : await (await import("@/lib/docx")).ficheToDOCX(current, template, asTable);
      saveFile(out.filename, out.blob);
      say(`${out.filename} est prêt.`);
    } catch (e) {
      console.error(e);
      say("L'export n'a pas abouti. Réessaie, ou retire la photo si elle est très lourde.", true);
    } finally { setBusy(null); }
  };

  const saveJSON = (list: Fiche[], name: string) => {
    if (!list.length) return say("Aucune fiche à sauvegarder pour l'instant.", true);
    const data = JSON.stringify({ app: "calliope", version: 1, fiches: list }, null, 2);
    saveFile(name, new Blob([data], { type: "application/json" }));
    say(`Sauvegarde prête : ${name}`);
  };
  const openJSON = async (file?: File) => {
    if (!file) return;
    try {
      const o = JSON.parse(await file.text());
      const raw: unknown[] = Array.isArray(o) ? o : o.fiches || (o.mode ? [o] : []);
      const list = raw.map(normalize).filter((f): f is Fiche => !!f);
      if (!list.length) throw new Error("vide");
      setFiches((all) => {
        const next = { ...all };
        for (const f of list) { if (next[f.id]) f.id = `${f.id}-${Date.now().toString(36)}`; next[f.id] = f; }
        return next;
      });
      open(list[list.length - 1].id);
      say(list.length > 1 ? `${list.length} fiches ouvertes.` : "Fiche ouverte.");
    } catch { say("Ce fichier n'est pas une sauvegarde Calliope.", true); }
  };

  const base = (f: Fiche) => titleOf(f).replace(/[\\/:*?"<>|«»]+/g, "").replace(/\s+/g, " ").trim().slice(0, 60) || "fiche";
  const q = query.trim().toLowerCase();
  const list = Object.values(fiches)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter((f) => !q || [f.titre, f.oeuvre, f.auteur, f.parcours].join(" ").toLowerCase().includes(q));
  const source = current?.mode === "tableau" && current.source ? fiches[current.source] : undefined;
  const pct = current ? filled(current) : 0;

  return (
    <main id="contenu"
      onDragOver={(e) => { if (e.dataTransfer.types.includes("Files")) e.preventDefault(); }}
      onDrop={(e) => { const file = e.dataTransfer.files[0]; if (file && /\.json$/i.test(file.name)) { e.preventDefault(); openJSON(file); } }}>
      {current && (
        <div className="tabs">
          <div className="seg" role="group" aria-label="Affichage">
            <button type="button" aria-pressed={tab === "edit"} onClick={() => setTab("edit")}>Écrire</button>
            <button type="button" aria-pressed={tab === "prev"} onClick={() => setTab("prev")}>Aperçu</button>
          </div>
        </div>
      )}

      <div className={`studio${current ? "" : " empty"}`} data-tab={tab}>
        <nav className="snav" aria-label="Mes fiches">
          <small>Nouvelle fiche</small>
          <button className="newb" type="button" onClick={() => create(newEL())}><b>Explication linéaire</b><span>Pour l&apos;oral</span></button>
          <button className="newb" type="button" onClick={() => create(newDissert())}><b>Dissertation</b><span>Fiche d&apos;œuvre</span></button>
          <button className="newb new3" type="button" onClick={() => create(newTableau())}><b>Tableau d&apos;explicitation</b><span>Mode 3 · nommer, citer, justifier, expliciter</span></button>
          <small>Mes fiches</small>
          <input type="search" placeholder="Chercher une fiche, un auteur…" aria-label="Chercher dans mes fiches" value={query} onChange={(e) => setQuery(e.target.value)} />
          <ul className="flist">
            {!list.length && <li className="fempty">{Object.keys(fiches).length ? "Aucune fiche ne correspond." : "Tes fiches apparaîtront ici."}</li>}
            {list.map((f) => (
              <li key={f.id}>
                <button type="button" aria-current={f.id === currentId} onClick={() => open(f.id)}>
                  <b>{f.titre || "Fiche sans titre"}</b>
                  <span>{MODE_LABEL[f.mode] + (f.auteur ? " · " + f.auteur : "")}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="sfoot">
            <span>{storageOk ? "Gardé dans ce navigateur, nulle part ailleurs." : "Non enregistré : pense au .json."}</span>
            <button className="mini-btn" type="button" onClick={() => saveJSON(Object.values(fiches), "mes-fiches.calliope.json")}>Sauvegarder toutes mes fiches</button>
            <label className="mini-btn">Ouvrir une sauvegarde .json
              <input type="file" accept=".json,application/json" className="sr" onChange={(e) => { openJSON(e.target.files?.[0]); e.target.value = ""; }} />
            </label>
          </div>
        </nav>

        {!current ? (
          <section className="edit full" aria-label="Choisir un format">
            <Welcome ready={ready} onCreate={create} />
          </section>
        ) : (
          <>
            <section className="edit" aria-label="Formulaire de la fiche">
              <div className="ehead">
                <div>
                  <span className="tag">{MODE_LABEL[current.mode]}{current.mode === "tableau" ? " · mode 3" : ""}</span>
                  <h1>{titleOf(current)}</h1>
                </div>
                <div className="eact">
                  <span className="meterline"><span className="bar2"><i style={{ width: `${pct}%` }} /></span><span>{pct} % rempli</span></span>
                  {confirmDelete ? (
                    <span className="confirm">Supprimer ?
                      <button className="mini-btn danger" type="button" onClick={() => remove(current.id)}>Oui, supprimer</button>
                      <button className="mini-btn" type="button" onClick={() => setConfirmDelete(false)}>Annuler</button>
                    </span>
                  ) : (
                    <button className="mini-btn" type="button" onClick={() => setConfirmDelete(true)}>Supprimer</button>
                  )}
                </div>
              </div>

              {current.mode !== "tableau" && (
                <div className="to3">
                  <p><b>Mode 3.</b> Transforme cette fiche en tableau d&apos;explicitation : chaque citation devient une ligne nommer, citer, justifier, expliciter.</p>
                  <button className="btn s sm" type="button" onClick={makeTable}>Créer le tableau</button>
                </div>
              )}

              {current.mode === "el" && <ElForm f={current} edit={edit} />}
              {current.mode === "dissert" && <DissertForm f={current} edit={edit} onError={(m) => say(m, true)} />}
              {current.mode === "tableau" && (
                <TableauForm f={current} edit={edit} sourceTitle={source ? titleOf(source) : undefined} onSource={() => source && open(source.id)} />
              )}
            </section>

            <aside className="prev" aria-label="Aperçu et export">
              <div className="bar3">
                {current.mode !== "tableau" ? (
                  <div className="seg" role="group" aria-label="Format d'export">
                    <button type="button" aria-pressed={format === "fiche"} onClick={() => setFormat("fiche")}>Fiche</button>
                    <button type="button" aria-pressed={format === "tableau"} onClick={() => setFormat("tableau")}>En tableau</button>
                  </div>
                ) : <span className="fmt-note">Tableau d&apos;explicitation</span>}
                <div className="exp">
                  <button className="btn p sm" type="button" disabled={!!busy} onClick={() => doExport("pdf")}>
                    {busy === "pdf" ? <span className="spin" /> : <DownloadIcon />}{asTable && current.mode !== "tableau" ? "Exporter en tableau" : "PDF"}
                  </button>
                  <button className="btn s sm" type="button" disabled={!!busy} onClick={() => doExport("docx")}>{busy === "docx" ? <span className="spin" /> : <DownloadIcon />}Word</button>
                  <button className="btn s sm" type="button" onClick={() => saveJSON([current], `${base(current)}.calliope.json`)}>.json</button>
                  <button className="btn s sm" type="button" aria-expanded={showDesign} aria-controls="design" onClick={() => setShowDesign((v) => !v)}>
                    <i className="swatch" style={{ background: `rgb(${template.bar.join(" ")})` }} aria-hidden="true" />Design
                  </button>
                </div>
              </div>
              {showDesign && <DesignPanel design={design} tune={tune} reset={() => setDesign({ ...DEFAULT_DESIGN, template: design.template })} />}
              <p className={`toast${toast?.err ? " err" : ""}`} role="status">{toast?.text}</p>
              <div className="pwrap">
                {deferred && <PdfPreview fiche={deferred} template={template} asTable={asTable} />}
              </div>
            </aside>
          </>
        )}
      </div>
    </main>
  );
}

/** Les réglages du PDF et du Word : modèle, couleur, police, taille, densité, surlignage, bandeau. */
function DesignPanel({ design, tune, reset }: { design: Design; tune: (p: Partial<Design>) => void; reset: () => void }) {
  const T = resolveDesign(design);
  const hex = "#" + T.bar.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  const Seg = <K extends keyof Design>({ k, label, options }: { k: K; label: string; options: [Design[K], string][] }) => (
    <div className="dz">
      <span>{label}</span>
      <div className="seg sm" role="group" aria-label={label}>
        {options.map(([v, l]) => {
          const on = design[k] === v || (design[k] === null && v === defaultOf(k, T));
          return <button key={String(v)} type="button" aria-pressed={on} onClick={() => tune({ [k]: v } as Partial<Design>)}>{l}</button>;
        })}
      </div>
    </div>
  );
  return (
    <div className="design" id="design">
      <div className="dz">
        <span>Modèle</span>
        <div className="seg sm" role="group" aria-label="Modèle de départ">
          {TEMPLATE_LIST.map((t) => (
            <button key={t.key} type="button" aria-pressed={design.template === t.key} title={t.description}
              onClick={() => tune({ ...DEFAULT_DESIGN, template: t.key as TemplateKey })}>{t.name}</button>
          ))}
        </div>
      </div>
      <div className="dz">
        <span>Couleur</span>
        <div className="swatches" role="group" aria-label="Couleur du document">
          {PALETTE.map((c) => (
            <button key={c.hex} type="button" className="sw" style={{ background: c.hex }} title={c.name} aria-label={c.name}
              aria-pressed={hex.toLowerCase() === c.hex} onClick={() => tune({ color: c.hex })} />
          ))}
          <label className="sw pick" title="Autre couleur">
            <span className="sr">Choisir une autre couleur</span>
            <input type="color" value={hex} onChange={(e) => tune({ color: e.target.value })} />
          </label>
        </div>
      </div>
      <Seg k="font" label="Police" options={[["sans", "Moderne"], ["serif", "Classique"]]} />
      <Seg k="size" label="Taille du texte" options={[["s", "Petite"], ["m", "Normale"], ["l", "Grande"]]} />
      <Seg k="density" label="Espacement" options={[["compact", "Compact"], ["normal", "Normal"], ["aere", "Aéré"]]} />
      <Seg k="highlight" label="Citations" options={[[true, "Surlignées"], [false, "Encadrées"]]} />
      <Seg k="band" label="Bandeau de couleur" options={[[true, "Oui"], [false, "Non"]]} />
      <button className="mini-btn" type="button" onClick={reset}>Revenir au modèle</button>
    </div>
  );
}

/** La valeur que le modèle donne à un réglage laissé tel quel. */
function defaultOf(k: keyof Design, T: ReturnType<typeof resolveDesign>): unknown {
  switch (k) {
    case "font": return T.family;
    case "size": return "m";
    case "density": return T.gap < 0.8 ? "compact" : T.gap > 1.2 ? "aere" : "normal";
    case "highlight": return !T.outline;
    case "band": return T.band;
    default: return undefined;
  }
}

function DownloadIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>;
}

function Welcome({ ready, onCreate }: { ready: boolean; onCreate: (f: Fiche) => void }) {
  const modes = [
    { tag: "EL · oral", title: "Explication linéaire", text: "Pour préparer chaque texte de ta liste d'oral.", items: ["Introduction et conclusion", "Problématique", "Mouvements, citations, procédés, analyse", "Question de grammaire"], make: newEL, ex: exampleEL },
    { tag: "Dissert · écrit", title: "Dissertation", text: "Pour travailler une œuvre intégrale.", items: ["Photo du livre", "Auteur, contexte, résumé, thèmes", "Citations clés et leur usage", "Sujets possibles et plans"], make: newDissert, ex: exampleDissert },
    { tag: "Mode 3", title: "Tableau d'explicitation", text: "Une ligne par idée, prête à réviser.", items: ["Nommer : le procédé", "Citer : la citation", "Justifier : la ligne ou le vers", "Expliciter : l'effet et le sens"], make: newTableau, ex: exampleTableau },
  ];
  return (
    <div className="welcome">
      <span className="tag">Créer ta fiche</span>
      <h1>Commence par choisir un format</h1>
      <p className="lead">Remplis ta fiche, regarde le PDF se construire, puis télécharge-le en PDF ou en Word. Tout reste dans ce navigateur : pas d&apos;inscription, rien n&apos;est envoyé.</p>
      <div className="modes">
        {modes.map((m) => (
          <article className="mode" key={m.title}>
            <span className="tag">{m.tag}</span>
            <h2>{m.title}</h2>
            <p>{m.text}</p>
            <ul>{m.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <div className="acts">
              <button className="btn p sm" type="button" disabled={!ready} onClick={() => onCreate(m.make())}>Nouvelle fiche</button>
              <button className="btn s sm" type="button" disabled={!ready} onClick={() => onCreate(m.ex())}>Voir un exemple</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
