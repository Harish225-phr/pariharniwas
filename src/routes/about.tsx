import { createFileRoute, Link } from "@tanstack/react-router";
import frontImg from "@/assets/parihar-niwas-front.png.asset.json";
import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import { MapPin } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Parihar Niwas | Private Residence in Kandaghat" },
      { name: "description", content: "About Parihar Niwas — a private family residence in the peaceful hills of Kandaghat, Himachal Pradesh, surrounded by pine forests and mountain views." },
      { property: "og:title", content: "About Parihar Niwas" },
      { property: "og:description", content: "A private family residence in the peaceful hills of Kandaghat, Himachal Pradesh." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { property: "og:image", content: frontImg.url },
      { name: "twitter:image", content: frontImg.url },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <PageHero
        eyebrow="About"
        title="A private family residence"
        subtitle="Parihar Niwas is a personal home in the peaceful surroundings of Kandaghat, Himachal Pradesh."
      />

      <section className="py-12 md:py-16 px-6">
        <div className="mx-auto max-w-3xl prose-lg text-lg leading-relaxed text-muted-foreground space-y-6">
          <p>
            Parihar Niwas sits on a gentle slope above the small hill town of Kandaghat, in the
            Solan district of Himachal Pradesh. It is a private family residence — not a hotel or
            a rental — built simply, in the rhythm of the mountains that surround it.
          </p>
          <p>
            The house looks out across pine-covered ridges that fold into the horizon. Wide
            windows and a shaded verandah bring the hillside indoors: birdsong at dawn, cool valley
            breezes through the day, and the deep quiet of a mountain evening.
          </p>
          <p>
            The design is unhurried and rooted in the region — a pitched red roof, whitewashed
            walls, timber-framed windows, and a stone staircase climbing to the upper floor. It is
            a home first, and a welcoming landmark for family and visitors making their way to
            Kandaghat.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-6 bg-beige/40">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-8">
          <img src={frontImg.url} alt="Front view of Parihar Niwas residence in Kandaghat" className="rounded-3xl shadow-xl w-full h-full object-cover aspect-[4/3]" loading="lazy" />
          <img src={aerialImg.url} alt="Aerial view of Parihar Niwas among the hills of Himachal Pradesh" className="rounded-3xl shadow-xl w-full h-full object-cover aspect-[4/3]" loading="lazy" />
        </div>
      </section>

      <section className="py-20 md:py-24 px-6 text-center">
        <Link to="/location" className="inline-flex items-center gap-2 rounded-full bg-forest text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-forest-deep transition">
          <MapPin className="h-4 w-4" /> Find the residence
        </Link>
      </section>

      <SiteFooter />
    </div>
  );
}
