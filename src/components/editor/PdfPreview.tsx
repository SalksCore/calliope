"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import type { Fiche } from "@/lib/fiche";
import type { Template } from "@/lib/templates";

type PdfJs = typeof import("pdfjs-dist/legacy/build/pdf.mjs");
let pdfjs: Promise<PdfJs> | null = null;
function loadPdfJs() {
  pdfjs ??= import("pdfjs-dist/legacy/build/pdf.mjs").then((m) => {
    m.GlobalWorkerOptions.workerSrc = asset("/pdfjs/pdf.worker.min.mjs");
    return m;
  });
  return pdfjs;
}

/**
 * Aperçu fidèle : le vrai PDF, généré par le même code que le téléchargement,
 * puis dessiné page par page. On garde l'aperçu précédent affiché pendant que
 * le suivant se prépare, pour qu'il ne clignote pas à chaque frappe.
 */
export function PdfPreview({ fiche, template, asTable }: { fiche: Fiche; template: Template; asTable: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [state, setState] = useState<"busy" | "ok" | "err">("busy");
  const [pages, setPages] = useState(0);
  const run = useRef(0);

  /* Largeur disponible, arrondie pour ne pas redessiner au moindre pixel. */
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width / 40) * 40));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!width) return;
    const id = ++run.current;
    setState("busy");
    const t = setTimeout(async () => {
      try {
        const [{ ficheToPDF }, lib] = await Promise.all([import("@/lib/pdf"), loadPdfJs()]);
        const { blob } = await ficheToPDF(fiche, template, asTable);
        if (id !== run.current) return;
        const task = lib.getDocument({ data: new Uint8Array(await blob.arrayBuffer()) });
        const doc = await task.promise;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const canvases: HTMLCanvasElement[] = [];
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (width / base.width) * ratio });
          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.className = "pdf-page";
          canvas.setAttribute("role", "img");
          canvas.setAttribute("aria-label", `Page ${n} sur ${doc.numPages}`);
          await page.render({ canvas, viewport }).promise;
          if (id !== run.current) { task.destroy(); return; }
          canvases.push(canvas);
        }
        task.destroy();
        host.current?.replaceChildren(...canvases);
        setPages(canvases.length);
        setState("ok");
      } catch (e) {
        console.error(e);
        if (id === run.current) setState("err");
      }
    }, 450);
    return () => clearTimeout(t);
  }, [fiche, template, asTable, width]);

  return (
    <div className="pdf-prev" data-state={state}>
      <p className="pdf-status" aria-live="polite">
        {state === "err" ? "L'aperçu n'a pas pu être dessiné. Le téléchargement reste possible."
          : state === "busy" ? "Mise à jour de l'aperçu…"
          : `${pages} page${pages > 1 ? "s" : ""} A4, exactement comme le PDF`}
      </p>
      <div className="pdf-pages" ref={host} />
    </div>
  );
}
