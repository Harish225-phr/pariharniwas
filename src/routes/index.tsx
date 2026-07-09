import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Mountain, Wind, Sunrise, Leaf, Sparkles, ExternalLink, X } from "lucide-react";
import { useEffect, useState } from "react";

import frontImg from "@/assets/parihar-niwas-front.png.asset.json";
import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";

const CANONICAL = "/";
const MAPS_LINK = "https://www.google.com/maps/search/?api=1&query=Parihar+Niwas+Kandaghat+22QX%2B463";
const MAPS_EMBED = "https://www.google.com/maps?q=22QX%2B463%20Kandaghat%20Himachal%20Pradesh%20173222&output=embed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Parihar Niwas | Kandaghat | Himachal Pradesh" },
      { name: "description", content: "Parihar Niwas is a private family residence located in Kandaghat, Himachal Pradesh, surrounded by peaceful mountain landscapes and beautiful natural views." },
      { property: "og:title", content: "Parihar Niwas | Kandaghat | Himachal Pradesh" },
      { property: "og:description", content: "A private family residence in the peaceful hills of Kandaghat, Himachal Pradesh." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL },
      { property: "og:image", content: aerialImg.url },
      { name: "twitter:title", content: "Parihar Niwas | Kandaghat | Himachal Pradesh" },
      { name: "twitter:description", content: "A private family residence in the peaceful hills of Kandaghat, Himachal Pradesh." },
      { name: "twitter:image", content: aerialImg.url },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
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

const gallery = [
  { src: aerialImg.url, alt: "Aerial view of Parihar Niwas surrounded by pine forests in Kandaghat", span: "md:col-span-2 md:row-span-2" },
  { src: frontImg.url, alt: "Front facade of Parihar Niwas residence with red roof under Himachal sky", span: "" },
  { src: aerialImg.url, alt: "Parihar Niwas nestled in the peaceful hills of Himachal Pradesh", span: "" },
  { src: frontImg.url, alt: "Parihar Niwas verandah overlooking the Kandaghat valley", span: "md:col-span-2" },
];

const features = [
  { icon: Mountain, title: "Mountain Views", text: "Layered ridges of the lower Himalayas visible from every window." },
  { icon: Leaf, title: "Peaceful Environment", text: "A quiet hillside sheltered by native pine and oak." },
  { icon: Wind, title: "Fresh Mountain Air", text: "Crisp, clean air carried down through the Kandaghat valley." },
  { icon: Sparkles, title: "Natural Beauty", text: "Wildflowers, birdsong, and open skies year-round." },
  { icon: Sunrise, title: "Beautiful Sunsets", text: "Warm golden light pouring over the western ridges each evening." },
];

function Index() {
  const [lightbox, setLightbox] = useState<string | null>(null);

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

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-40">
        <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between glass rounded-b-2xl">
          <a href="#top" className="font-serif text-lg md:text-xl font-semibold tracking-tight text-forest-deep">
            Parihar Niwas
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-forest transition">About</a>
            <a href="#gallery" className="hover:text-forest transition">Gallery</a>
            <a href="#surroundings" className="hover:text-forest transition">Surroundings</a>
            <a href="#location" className="hover:text-forest transition">Location</a>
          </nav>
          <a href="#location" className="text-xs md:text-sm rounded-full bg-forest text-primary-foreground px-4 py-2 hover:bg-forest-deep transition">
            Visit
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative h-[100svh] w-full overflow-hidden">
        <div className="absolute inset-0 animate-slow-zoom">
          <img
            src={aerialImg.url}
            alt="Parihar Niwas private residence set amid the forested hills of Kandaghat, Himachal Pradesh"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60" />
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
              <a href="#location" className="inline-flex items-center gap-2 rounded-full bg-white text-forest-deep px-6 py-3 text-sm font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] transition">
                <MapPin className="h-4 w-4" /> View Location
              </a>
              <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-white/60 text-white px-6 py-3 text-sm font-medium hover:bg-white/10 transition">
                Explore
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-xs tracking-widest uppercase">
          <span className="inline-block animate-bounce">↓ Scroll</span>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 md:py-32 px-6">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">About</p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">A quiet home in the hills</h2>
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
            Parihar Niwas is a private family residence located in the peaceful surroundings of
            Kandaghat, Himachal Pradesh. Surrounded by beautiful hills and natural landscapes,
            it reflects the calm lifestyle of the region while serving as a welcoming landmark
            for family and visitors.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 md:py-28 px-6 bg-beige/40">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-14" data-reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">Gallery</p>
            <h2 className="font-serif text-4xl md:text-5xl">The residence</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3 md:gap-4" data-reveal>
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setLightbox(g.src)}
                className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-shadow ${g.span}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Surroundings */}
      <section id="surroundings" className="py-24 md:py-32 px-6">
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
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-24 md:py-32 px-6 bg-forest-deep text-white">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
          <div data-reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-white/60 mb-4">Location</p>
            <h2 className="font-serif text-4xl md:text-5xl mb-6">Find your way here</h2>
            <address className="not-italic text-lg text-white/85 leading-relaxed mb-8">
              <strong className="block font-serif text-2xl text-white mb-2">Parihar Niwas</strong>
              22QX+463<br />
              Kandaghat<br />
              Himachal Pradesh 173222<br />
              India
            </address>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white text-forest-deep px-6 py-3 text-sm font-medium hover:bg-beige transition"
            >
              <MapPin className="h-4 w-4" /> Open in Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 h-[380px] md:h-[460px]" data-reveal>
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

      {/* Contact */}
      <section id="contact" className="py-24 md:py-28 px-6">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">Contact</p>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Visit Parihar Niwas</h2>
          <p className="text-muted-foreground mb-8">
            22QX+463, Kandaghat, Himachal Pradesh 173222, India
          </p>
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-forest-deep transition"
          >
            <MapPin className="h-4 w-4" /> Open in Google Maps
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10 px-6 text-center text-sm text-muted-foreground">
        <p className="font-serif text-lg text-forest-deep mb-1">Parihar Niwas</p>
        <p>Private Residence · Kandaghat, Himachal Pradesh</p>
        <p className="mt-2 text-xs">© 2026 Parihar Niwas</p>
      </footer>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-up"
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <img src={lightbox} alt="Parihar Niwas" className="max-h-[90vh] max-w-[92vw] object-contain rounded-xl shadow-2xl" />
        </div>
      )}
    </div>
  );
}
