import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { asset } from "@/lib/asset";
import { KEYWORDS, SEO_DESCRIPTION, SEO_TITLE } from "@/config/seo";
import { ROBOTS_META } from "@/components/salks/seo";
import { Footer, Header } from "@/components/Chrome";
import { themeScript } from "@/components/salks/theme";
import { fontVars } from "@/components/salks/fonts";
import { KitEffects } from "@/components/salks/KitEffects";
import { SalksAnalytics } from "@/components/salks/SalksAnalytics";
import "@/components/salks/kit.css";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: SEO_TITLE, template: `%s · ${site.name}` },
  description: SEO_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: site.name,
  category: "education",
  authors: [{ name: site.author.name, url: "https://salks.me" }],
  creator: site.author.name,
  alternates: { canonical: "/" },
  robots: ROBOTS_META,
  icons: { icon: asset("/img/favicon.svg") },
  openGraph: { title: SEO_TITLE, description: SEO_DESCRIPTION, url: "/", siteName: site.name, locale: "fr_FR", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Calliope, fiches du bac de français" }] },
  twitter: { card: "summary_large_image", images: ["/og.png"], title: SEO_TITLE, description: SEO_DESCRIPTION },
};

export const viewport: Viewport = {
  themeColor: "#12140f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontVars} suppressHydrationWarning>
      <head>
        {/* Applique le thème choisi (clé historique calliope-theme) avant le premier rendu. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript("calliope-theme") }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <KitEffects />
        <SalksAnalytics site="calliope" />
      </body>
    </html>
  );
}
