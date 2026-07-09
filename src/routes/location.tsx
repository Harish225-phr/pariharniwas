import { createFileRoute } from "@tanstack/react-router";
import { MapPin, ExternalLink, Compass } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { MAPS_LINK, MAPS_EMBED } from "@/lib/constants";
import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";

export const Route = createFileRoute("/location")({
  head: () => ({
    meta: [
      { title: "Location | Parihar Niwas, Kandaghat 173222" },
      { name: "description", content: "Location and directions to Parihar Niwas — 22QX+463, Kandaghat, Himachal Pradesh 173222, India." },
      { property: "og:title", content: "Location — Parihar Niwas" },
      { property: "og:description", content: "22QX+463, Kandaghat, Himachal Pradesh 173222, India." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/location" },
      { property: "og:image", content: aerialImg.url },
      { name: "twitter:image", content: aerialImg.url },
    ],
    links: [{ rel: "canonical", href: "/location" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Place",
          name: "Parihar Niwas",
          address: {
            "@type": "PostalAddress",
            streetAddress: "22QX+463",
            addressLocality: "Kandaghat",
            addressRegion: "Himachal Pradesh",
            postalCode: "173222",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Location,
});

function Location() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <PageHero
        eyebrow="Location"
        title="Find your way to Parihar Niwas"
        subtitle="Kandaghat, Solan district — on the old road that climbs toward Shimla."
      />

      <section className="py-12 md:py-16 px-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-10 items-start">
          <div>
            <address className="not-italic text-lg text-foreground leading-relaxed mb-6">
              <strong className="block font-serif text-2xl mb-2">Parihar Niwas</strong>
              22QX+463<br />
              Kandaghat<br />
              Himachal Pradesh 173222<br />
              India
            </address>
            <ul className="text-sm text-muted-foreground space-y-3 mb-8">
              <li className="flex gap-2"><Compass className="h-4 w-4 text-forest mt-0.5" /> Plus Code: 22QX+463, Kandaghat</li>
              <li className="flex gap-2"><MapPin className="h-4 w-4 text-forest mt-0.5" /> Solan district, Himachal Pradesh</li>
            </ul>
            <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-forest-deep transition">
              <MapPin className="h-4 w-4" /> Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <div className="mt-10 p-6 rounded-2xl bg-beige/60 border border-border">
              <h2 className="font-serif text-xl mb-2">Getting here</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Kandaghat is on NH-5, roughly 30 km before Shimla. The nearest railway station is
                Kandaghat itself on the Kalka–Shimla line, and the nearest airport is Shimla
                (Jubbarhatti). Chandigarh is about 3 hours by road.
              </p>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-border h-[420px] md:h-[560px]">
            <iframe
              src={MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map showing Parihar Niwas in Kandaghat, Himachal Pradesh"
            />
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
