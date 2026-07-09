import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { X } from "lucide-react";
import frontImg from "@/assets/parihar-niwas-front.png.asset.json";
import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Parihar Niwas, Kandaghat" },
      { name: "description", content: "Photo gallery of Parihar Niwas — the residence and the surrounding hills of Kandaghat, Himachal Pradesh." },
      { property: "og:title", content: "Gallery — Parihar Niwas" },
      { property: "og:description", content: "Photos of Parihar Niwas and its hillside surroundings in Kandaghat." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/gallery" },
      { property: "og:image", content: aerialImg.url },
      { name: "twitter:image", content: aerialImg.url },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: Gallery,
});

const items = [
  { src: aerialImg.url, alt: "Aerial view of Parihar Niwas surrounded by pine forests in Kandaghat", span: "md:col-span-2 md:row-span-2" },
  { src: frontImg.url, alt: "Front facade of Parihar Niwas with red roof under Himachal sky" },
  { src: aerialImg.url, alt: "Parihar Niwas nestled in the peaceful hills of Himachal Pradesh" },
  { src: frontImg.url, alt: "Parihar Niwas verandah overlooking the Kandaghat valley", span: "md:col-span-2" },
  { src: aerialImg.url, alt: "Parihar Niwas seen from above with the hillside behind" },
  { src: frontImg.url, alt: "Details of Parihar Niwas — timber windows and whitewashed walls" },
];

function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <PageHero eyebrow="Gallery" title="The residence in pictures" subtitle="A quiet home framed by pine, oak and open Himalayan sky." />

      <section className="pb-24 px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4">
            {items.map((g, i) => (
              <button
                key={i}
                onClick={() => setLightbox(g.src)}
                className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-shadow ${g.span ?? ""}`}
              >
                <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div onClick={() => setLightbox(null)} className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up">
          <button className="absolute top-6 right-6 text-white/80 hover:text-white p-2" aria-label="Close">
            <X className="h-6 w-6" />
          </button>
          <img src={lightbox} alt="Parihar Niwas" className="max-h-[90vh] max-w-[92vw] object-contain rounded-xl shadow-2xl" />
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
