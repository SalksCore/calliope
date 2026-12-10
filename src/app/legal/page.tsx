import type { Metadata } from "next";
import { KitLegalHub } from "@/components/salks/KitLegal";
import { legalMetadata } from "@/components/salks/seo";

export const metadata: Metadata = { ...legalMetadata({ site: "Calliope", lang: "fr", url: "/legal/" }), alternates: { canonical: "/legal/" } };

export default function LegalIndex() {
  return <KitLegalHub site="calliope" siteName="Calliope" lang="fr" base="/legal" />;
}
