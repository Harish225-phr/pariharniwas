import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Mountain, Wind, Sunrise, Leaf, Sparkles, ArrowRight, TreePine, Compass } from "lucide-react";
import { useEffect } from "react";

import frontImg from "@/assets/parihar-niwas-front.png.asset.json";
import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Parihar Niwas | Kandaghat | Himachal Pradesh" },
      { name: "description", content: "Parihar Niwas is a private family residence located in Kandaghat, Himachal Pradesh, surrounded by peaceful mountain landscapes and beautiful natural views." },
      { property: "og:title", content: "Parihar Niwas | Kandaghat | Himachal Pradesh" },
      { property: "og:description", content: "A private family residence in the peaceful hills of Kandaghat, Himachal Pradesh." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: aerialImg.url },
      { name: "twitter:title", content: "Parihar Niwas | Kandaghat | Himachal Pradesh" },
      { name: "twitter:description", content: "A private family residence in the peaceful hills of Kandaghat, Himachal Pradesh." },
      { name: "twitter:image", content: aerialImg.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Place",
          name: "Parihar Niwas",
          description: "Private family residence in Kandaghat, Himachal Pradesh, surrounded by peaceful mountain landscapes.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "22QX+463",
            addressLocality: "Kandaghat",
            addressRegion: "Himachal Pradesh",
            postalCode: "173222",
            addressCountry: "IN",
          },
          image: [frontImg.url, aerialImg.url],
        }),
      },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Mountain, title: "Mountain Views", text: "Layered Himalayan ridges from every window." },
  { icon: Leaf, title: "Peaceful Environment", text: "Quiet hillside sheltered by pine and oak." },
  { icon: Wind, title: "Fresh Mountain Air", text: "Crisp air drifting through the Kandaghat valley." },
  { icon: Sparkles, title: "Natural Beauty", text: "Wildflowers, birdsong and open skies." },
  { icon: Sunrise, title: "Beautiful Sunsets", text: "Golden light over the western ridges each evening." },
];

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("animate-fade-up");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav transparent />

      {/* Hero */}
      <section className="relative h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0 animate-slow-zoom">
          <img
            src={aerialImg.url}
            alt="Parihar Niwas private residence set amid forested hills of Kandaghat, Himachal Pradesh"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/60" />
        <div className="relative h-full flex items-center justify-center px-6">
          <div className="text-center max-w-3xl">
            <p className="animate-fade-up text-xs md:text-sm tracking-[0.3em] uppercase text-white/80 mb-6">
              Kandaghat · Himachal Pradesh
            </p>
            <h1 className="animate-fade-up font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-white leading-[1.02]" style={{ animationDelay: "0.1s" }}>
              Parihar Niwas
            </h1>
            <p className="animate-fade-up mt-6 text-base md:text-lg text-white/85 max-w-xl mx-auto" style={{ animationDelay: "0.2s" }}>
              A private residence in the peaceful hills of Kandaghat, Himachal Pradesh.
            </p>
            <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "0.3s" }}>
              <Link to="/location" className="inline-flex items-center gap-2 rounded-full bg-white text-forest-deep px-6 py-3 text-sm font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] transition">
                <MapPin className="h-4 w-4" /> View Location
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/60 text-white px-6 py-3 text-sm font-medium hover:bg-white/10 transition">
                Explore
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-widest uppercase">
          <span className="inline-block animate-bounce">↓ Scroll</span>
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">Welcome</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-8">A quiet home in the hills</h2>
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
            Parihar Niwas is a private family residence located in the peaceful surroundings of
            Kandaghat, Himachal Pradesh. Surrounded by beautiful hills and natural landscapes,
            it reflects the calm lifestyle of the region while serving as a welcoming landmark
            for family and visitors.
          </p>
          <div className="mt-10">
            <Link to="/about" className="inline-flex items-center gap-2 text-forest hover:text-forest-deep font-medium">
              Read more about the residence <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Split feature: heritage */}
      <section className="py-20 md:py-24 px-6 bg-beige/40">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-3xl overflow-hidden shadow-xl" data-reveal>
            <img src={frontImg.url} alt="Front elevation of Parihar Niwas with its red roof and covered verandah" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div data-reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">The Residence</p>
            <h2 className="font-serif text-3xl md:text-4xl mb-6">Built for the mountains</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Set on a gentle slope above Kandaghat, the house looks out over pine-covered ridges
              that fold into the horizon. Wide windows and a shaded verandah invite the hillside
              in — birdsong at dawn, cool valley breezes through the day, and quiet skies at night.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The design is unhurried and rooted in the region: a pitched red roof, whitewashed
              walls, timber-framed windows, and a stone staircase climbing to the upper floor.
            </p>
          </div>
        </div>
      </section>

      {/* Location snippet */}
      <section className="py-20 md:py-24 px-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div data-reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">Where we are</p>
            <h2 className="font-serif text-3xl md:text-4xl mb-6">Kandaghat, Solan district</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Kandaghat sits at roughly 1,450 metres in the Solan district of Himachal Pradesh,
              on the old road that winds up to Shimla. It is known for its clean air, pine forests
              and unhurried pace — a small hill town away from the crowded routes.
            </p>
            <ul className="text-sm text-muted-foreground space-y-2 mb-8">
              <li className="flex gap-2"><Compass className="h-4 w-4 text-forest mt-0.5" /> Plus Code 22QX+463, Kandaghat</li>
              <li className="flex gap-2"><TreePine className="h-4 w-4 text-forest mt-0.5" /> Surrounded by pine and oak forests</li>
              <li className="flex gap-2"><Mountain className="h-4 w-4 text-forest mt-0.5" /> Views across the lower Himalayan ridges</li>
            </ul>
            <Link to="/location" className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-forest-deep transition">
              <MapPin className="h-4 w-4" /> View on the map
            </Link>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/3]" data-reveal>
            <img src={aerialImg.url} alt="Aerial view of Parihar Niwas showing its position on the Kandaghat hillside" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Surroundings preview */}
      <section className="py-24 md:py-28 px-6 bg-beige/40">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14" data-reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">Surroundings</p>
            <h2 className="font-serif text-4xl md:text-5xl">The nature around</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5" data-reveal>
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="h-11 w-11 rounded-xl bg-forest/10 text-forest flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-xl mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/surroundings" className="inline-flex items-center gap-2 text-forest hover:text-forest-deep font-medium">
              More about the surroundings <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-28 px-6 bg-forest-deep text-white">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-white/60 mb-4">Visit</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Find your way to Parihar Niwas</h2>
          <p className="text-white/80 mb-10 max-w-xl mx-auto">
            22QX+463, Kandaghat, Himachal Pradesh 173222, India.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/location" className="inline-flex items-center gap-2 rounded-full bg-white text-forest-deep px-6 py-3 text-sm font-medium hover:bg-beige transition">
              <MapPin className="h-4 w-4" /> View Location
            </Link>
            <Link to="/gallery" className="inline-flex items-center gap-2 rounded-full border border-white/60 text-white px-6 py-3 text-sm font-medium hover:bg-white/10 transition">
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
