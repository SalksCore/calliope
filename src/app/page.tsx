import { Content } from "@/components/Content";
import { JsonLd } from "@/components/salks/JsonLd";
import { FAQ, jsonLd } from "@/config/seo";

export default function Home() {
  return (
    <main id="contenu">
      <JsonLd data={jsonLd()} />
      <Content faq={FAQ} />
    </main>
  );
}
