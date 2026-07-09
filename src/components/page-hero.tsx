import aerialImg from "@/assets/parihar-niwas-aerial.png.asset.json";

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={aerialImg.url} alt="" aria-hidden className="h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />
      </div>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-forest mb-4">{eyebrow}</p>
        <h1 className="font-serif text-4xl md:text-6xl font-semibold text-foreground leading-tight">{title}</h1>
        {subtitle && (
          <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
