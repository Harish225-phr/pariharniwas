import { createFileRoute } from "@tanstack/react-router";
import { Mountain, Wind, Sunrise, Leaf, Sparkles, TreePine, Bird, CloudSun } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PageHero } from "@/components/page-hero";
import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";

export const Route = createFileRoute("/surroundings")({
  head: () => ({
    meta: [
      { title: "Surroundings | Parihar Niwas, Kandaghat" },
      { name: "description", content: "The natural surroundings of Parihar Niwas — mountain views, pine forests, fresh air and peaceful Himalayan landscapes in Kandaghat." },
      { property: "og:title", content: "Surroundings — Parihar Niwas" },
      { property: "og:description", content: "Mountain views, pine forests and peaceful landscapes around Parihar Niwas in Kandaghat." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/surroundings" },
      { property: "og:image", content: aerialImg.url },
      { name: "twitter:image", content: aerialImg.url },
    ],
    links: [{ rel: "canonical", href: "/surroundings" }],
  }),
  component: Surroundings,
});

const features = [
  { icon: Mountain, title: "Mountain Views", text: "Layered ridges of the lower Himalayas stretch to the horizon on clear days." },
  { icon: Leaf, title: "Peaceful Environment", text: "A quiet hillside sheltered by native pine and oak, away from busy roads." },
  { icon: Wind, title: "Fresh Air", text: "Crisp, clean mountain air drifts through the valley all year round." },
  { icon: Sparkles, title: "Natural Beauty", text: "Wildflowers, birdsong and open skies frame every part of the day." },
  { icon: Sunrise, title: "Beautiful Sunsets", text: "Golden light pours over the western ridges each evening." },
  { icon: TreePine, title: "Pine Forests", text: "Dense stands of Himalayan pine surround the property on every side." },
  { icon: Bird, title: "Local Wildlife", text: "Himalayan birds, langurs and the occasional deer pass through the hillside." },
  { icon: CloudSun, title: "Gentle Weather", text: "Cool summers, crisp autumns and quiet snowfall in winter." },
];

function Surroundings() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <PageHero
        eyebrow="Surroundings"
        title="The nature around Parihar Niwas"
        subtitle="Kandaghat lies at roughly 1,450 metres in the Solan district — pine ridges, clean air, and unhurried mountain days."
      />

      <section className="py-12 md:py-16 px-6">
        <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="h-11 w-11 rounded-xl bg-forest/10 text-forest flex items-center justify-center mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-serif text-xl mb-2">{title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-24 px-6 bg-beige/40">
        <div className="mx-auto max-w-3xl text-center space-y-6 text-lg text-muted-foreground leading-relaxed">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground">Life at hillside pace</h2>
          <p>
            Mornings arrive slowly here — mist along the ridges, sunlight edging through the pines,
            and the calls of Himalayan birds. Afternoons are warm and still. Evenings bring long
            sunsets across the valley and a sky that fills with stars once the last light fades.
          </p>
          <p>
            Kandaghat sits on the old road to Shimla, but the residence itself is tucked into a
            quiet stretch of hillside — close to the town, yet far enough to hear only the wind in
            the trees.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
