<!-- Écrit par scripts/readme.mjs (dépôt SalksCore/SalksCore) : modifier scripts/readmes/calliope.md puis relancer. -->

<p><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/banner-light.svg"><img src="docs/readme/banner-dark.svg" width="100%" alt="Calliope : Tes fiches du bac, prêtes à imprimer. Explication linéaire, dissertation, tableau d’explicitation. PDF ou Word."></picture></p>
<p align="center">
<picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/badge-agpl-3-0-light.svg"><img src="docs/readme/badge-agpl-3-0-dark.svg" height="28" alt="AGPL-3.0"></picture>
<picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/badge-next-js-16-light.svg"><img src="docs/readme/badge-next-js-16-dark.svg" height="28" alt="Next.js 16"></picture>
<picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/badge-100-statique-light.svg"><img src="docs/readme/badge-100-statique-dark.svg" height="28" alt="100 % statique"></picture>
<picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/badge-pdf-word-light.svg"><img src="docs/readme/badge-pdf-word-dark.svg" height="28" alt="PDF + Word"></picture>
<picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/badge-sans-compte-light.svg"><img src="docs/readme/badge-sans-compte-dark.svg" height="28" alt="Sans compte"></picture>
</p>
<p align="center">
<a href="https://calliope.salks.me/fiches"><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/btn-ouvrir-calliope-light.svg"><img src="docs/readme/btn-ouvrir-calliope-dark.svg" height="46" alt="Ouvrir Calliope"></picture></a>&nbsp;
<a href="#lancer-en-local"><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/btn-lancer-en-local-light.svg"><img src="docs/readme/btn-lancer-en-local-dark.svg" height="46" alt="Lancer en local"></picture></a>&nbsp;
<a href="https://github.com/SalksCore/calliope/issues"><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/btn-proposer-une-idee-light.svg"><img src="docs/readme/btn-proposer-une-idee-dark.svg" height="46" alt="Proposer une idée"></picture></a>
</p>

## Ce qu'elle fait

<p><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/features-light.svg"><img src="docs/readme/features-dark.svg" width="100%" alt="Trois modes : EL, dissertation, tableau Nommer · Citer · Justifier · Expliciter. Design du PDF : Modèle, couleur, police, taille, citations surlignées. Aperçu fidèle : Le vrai PDF, rendu pendant que tu écris. Rien ne part : Tes fiches restent dans ton navigateur"></picture></p>

| Mode | Pour | Ce que contient la fiche |
|---|---|---|
| **Explication linéaire** | L'oral | Intro et conclusion, problématique, mouvements avec leurs lignes, citations avec procédés et analyse, question de grammaire |
| **Dissertation** | L'écrit | Œuvre, auteur, mouvement, parcours, contexte, résumé, thèmes, citations clés, sujets et plans |
| **Tableau d'explicitation** | Les deux | Une ligne par citation : **Nommer** le procédé, **Citer**, **Justifier** (ligne), **Expliciter** |

Toute fiche, ancienne ou nouvelle, peut aussi s'exporter **en tableau**.

<table><tr><td width="50%"><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/studio-light.png"><img src="docs/readme/studio-dark.png" alt="Le studio et l’aperçu du PDF"></picture></td><td width="50%"><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/tableau-light.png"><img src="docs/readme/tableau-dark.png" alt="Le tableau d’explicitation"></picture></td></tr></table>

## Le design du PDF

| Réglage | Choix |
|---|---|
| **Modèle** | Calliope, Classique, Encre |
| **Couleur** | Une palette, ou n'importe quelle couleur |
| **Police** | Sans empattement ou à empattement |
| **Taille et espacement** | Petite, moyenne ou grande ; compact ou aéré |
| **Citations et bandeau** | Surlignées ou encadrées, bandeau de titre ou non |

L'aperçu affiche **le vrai PDF**, rendu avec pdf.js à chaque modification.

## Utiliser Calliope

Rien à installer : [calliope.salks.me](https://calliope.salks.me). Tes fiches restent dans ton navigateur. Pour les garder ou changer d'appareil, exporte-les en `.json` et réimporte-les.

## Lancer en local

Il faut **Node.js 20.9** ou plus récent.

```bash
git clone https://github.com/SalksCore/calliope.git
cd calliope
npm install
npm run dev          # http://localhost:3000
```

## Mettre en ligne

```bash
npm run build        # site 100 % statique dans out/
```

Pose le dossier `out/` sur n'importe quel hébergeur de fichiers. Le site officiel tourne sur Cloudflare. Le pied de page et les pages légales viennent du kit commun des sites Salks (`src/components/salks`) : remplace-les par les tiens si tu héberges ta copie.

## Comment c'est construit

| Fichier | Rôle |
|---|---|
| `src/lib/fiche.ts` | Les trois modes et la conversion en tableau |
| `src/lib/blocks.ts` | Met une fiche à plat : l'aperçu, le PDF et le Word lisent ces blocs |
| `src/lib/design.ts`, `templates.ts` | Modèles, palette, police, taille |
| `src/lib/pdf.ts`, `docx.ts` | Exports avec [jsPDF](https://github.com/parallax/jsPDF) et [docx](https://github.com/dolanmiu/docx), chargés au clic |
| `src/components/editor/` | Le studio, les formulaires et l'aperçu fidèle |

Next.js 16 (export statique), React 19, TypeScript. Aucun appel à un service tiers, aucune donnée envoyée.

## Contribuer

Tout est dans [CONTRIBUTING.md](CONTRIBUTING.md), y compris comment ajouter un mode de fichage. Les idées vont dans les [issues](https://github.com/SalksCore/calliope/issues).

## Licence

[GNU AGPL-3.0](LICENSE). Les versions publiées avant décembre 2026 restent sous MIT.

<p><a href="https://salks.me"><picture><source media="(prefers-color-scheme: light)" srcset="docs/readme/footer-light.svg"><img src="docs/readme/footer-dark.svg" width="100%" alt="Conçu, développé et maintenu par Salks. Hermès  ·  Mnémosyne  ·  Calliope  ·  MySchool"></picture></a></p>
