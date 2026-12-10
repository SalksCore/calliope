import { TEMPLATES, type Rgb, type Template, type TemplateKey } from "./templates";

/*
 * Le design du PDF et du Word, choisi par l'élève : un modèle de départ, puis ses
 * réglages (couleur, police, taille, densité, surlignage, bandeau). null = la valeur du modèle.
 * Gardé dans le navigateur avec les préférences (calliope.prefs.v1), comme avant.
 */
export type Design = {
  template: TemplateKey;
  color: string | null;
  font: "sans" | "serif" | null;
  size: "s" | "m" | "l" | null;
  density: "compact" | "normal" | "aere" | null;
  highlight: boolean | null;
  band: boolean | null;
};

export const DEFAULT_DESIGN: Design = { template: "calliope", color: null, font: null, size: null, density: null, highlight: null, band: null };

/** Couleurs proposées (pensées pour l'impression), en plus du sélecteur libre. */
export const PALETTE: { name: string; hex: string }[] = [
  { name: "Olive", hex: "#8a9a52" },
  { name: "Sapin", hex: "#2f7d5b" },
  { name: "Océan", hex: "#2f6fb5" },
  { name: "Indigo", hex: "#5a4fc4" },
  { name: "Prune", hex: "#8e3f8a" },
  { name: "Framboise", hex: "#c23b6b" },
  { name: "Brique", hex: "#c0512f" },
  { name: "Ambre", hex: "#c98a12" },
  { name: "Encre", hex: "#1a171c" },
];

const SIZES = { s: -1, m: 0, l: 1.2 } as const;
const GAPS = { compact: 0.65, normal: 1, aere: 1.35 } as const;

export const toRgb = (hex: string): Rgb => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const toHex = (c: Rgb) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const mix = (a: Rgb, b: Rgb, k: number): Rgb => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * k) as Rgb;
/** Luminance relative (WCAG) */
const lum = (c: Rgb) => {
  const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
};

/** Assombrit une couleur jusqu'à un contraste d'au moins 4,5:1 sur blanc (texte des surtitres). */
function readable(c: Rgb): Rgb {
  let out = c;
  for (let i = 0; i < 20 && (1.05 / (lum(out) + 0.05)) < 4.5; i++) out = mix(out, [0, 0, 0], 0.12);
  return out;
}

/** Le modèle final : celui de départ, corrigé par les réglages de l'élève. */
export function resolveDesign(d: Design): Template {
  const base = TEMPLATES[d.template] ?? TEMPLATES.calliope;
  const T: Template = { ...base };
  if (d.color && /^#[0-9a-f]{3,6}$/i.test(d.color)) {
    const c = toRgb(d.color);
    T.bar = c;
    T.accent = readable(c);
    T.highlight = mix(c, [255, 255, 255], 0.88);
  }
  if (d.font) { T.family = d.font; T.label = d.font === "serif" && base.label === "serif" ? "serif" : base.label; T.docFont = d.font === "serif" ? "Georgia" : "Calibri"; }
  if (d.size) T.size = base.size + SIZES[d.size];
  if (d.density) T.gap = GAPS[d.density];
  if (d.highlight !== null) T.outline = !d.highlight;
  if (d.band !== null) T.band = d.band;
  return T;
}

/** Relit des préférences enregistrées (anciennes comprises : { template }). */
export function readDesign(raw: unknown): Design {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<Design> & { design?: Partial<Design> };
  const src = { ...r, ...(r.design ?? {}) };
  return {
    template: src.template && src.template in TEMPLATES ? src.template : "calliope",
    color: typeof src.color === "string" ? src.color : null,
    font: src.font === "sans" || src.font === "serif" ? src.font : null,
    size: src.size === "s" || src.size === "m" || src.size === "l" ? src.size : null,
    density: src.density === "compact" || src.density === "normal" || src.density === "aere" ? src.density : null,
    highlight: typeof src.highlight === "boolean" ? src.highlight : null,
    band: typeof src.band === "boolean" ? src.band : null,
  };
}
