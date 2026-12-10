import { site } from "@/config/site";
import { KitFooter, KitHeader } from "./salks/Kit";

const NAV = [
  { href: "/#comment", label: "Comment ça marche" },
  { href: "/#modeles", label: "Modèles" },
  { href: "/#formats", label: "Formats" },
  { href: "/#donnees", label: "Tes données" },
];

/** En-tête « Calliope by Salks. ». Le thème garde sa clé historique (calliope-theme). */
export function Header() {
  return <KitHeader site="calliope" name="Calliope" home="/" nav={NAV} cta={{ href: "/fiches/", label: "Créer ma fiche" }} themeKey="calliope-theme" />;
}

export function Footer() {
  return (
    <KitFooter site="calliope" name="Calliope" home="/" links={[
      { href: "/fiches/", label: "Créer ma fiche" },
      { href: "/#modeles", label: "Les modèles" },
      { href: site.repo, label: "Code source" },
      { href: `${site.repo}/issues`, label: "Signaler un problème" },
    ]} />
  );
}
