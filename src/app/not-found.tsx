import Link from "next/link";
import { Glyph } from "@/components/salks/Kit";

export default function NotFound() {
  return (
    <main id="contenu" className="err">
      <div className="c box">
        <Glyph site="calliope" />
        <span className="pill">Erreur 404 · page introuvable</span>
        <h1>Cette page s&apos;est perdue.</h1>
        <p className="lead">Même la muse ne la retrouve pas. Reviens à l&apos;accueil ou commence une fiche.</p>
        <div className="cta">
          <Link className="btn p" href="/fiches/">Créer ma fiche</Link>
          <Link className="btn s" href="/">Retour à l&apos;accueil</Link>
        </div>
      </div>
    </main>
  );
}
