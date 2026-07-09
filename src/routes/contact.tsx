import { createFileRoute } from "@tanstack/react-router";
import { MapPin, ExternalLink } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { MAPS_LINK } from "@/lib/constants";
import frontImg from "@/assets/parihar-niwas-front.png.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Parihar Niwas, Kandaghat" },
      { name: "description", content: "Contact address for Parihar Niwas — 22QX+463, Kandaghat, Himachal Pradesh 173222, India." },
      { property: "og:title", content: "Contact — Parihar Niwas" },
      { property: "og:description", content: "Address for Parihar Niwas in Kandaghat, Himachal Pradesh." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { property: "og:image", content: frontImg.url },
      { name: "twitter:image", content: frontImg.url },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <PageHero eyebrow="Contact" title="Visit Parihar Niwas" subtitle="A private residence in Kandaghat, Himachal Pradesh." />

      <section className="py-12 md:py-16 px-6">
        <div className="mx-auto max-w-xl text-center">
          <address className="not-italic text-lg text-foreground leading-relaxed mb-8">
            <strong className="block font-serif text-2xl mb-2">Parihar Niwas</strong>
            22QX+463<br />
            Kandaghat<br />
            Himachal Pradesh 173222<br />
            India
          </address>
          <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-forest-deep transition">
            <MapPin className="h-4 w-4" /> Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <p className="mt-10 text-sm text-muted-foreground">
            Parihar Niwas is a private family residence. For directions, please use the map link above.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
