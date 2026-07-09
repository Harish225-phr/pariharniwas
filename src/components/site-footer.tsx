import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-12 px-6 bg-background">
      <div className="mx-auto max-w-6xl grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <p className="font-serif text-xl text-forest-deep mb-2">Parihar Niwas</p>
          <p className="text-muted-foreground">
            A private family residence in the peaceful hills of Kandaghat, Himachal Pradesh.
          </p>
        </div>
        <div>
          <p className="font-medium text-foreground mb-3">Explore</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link to="/about" className="hover:text-forest">About</Link></li>
            <li><Link to="/gallery" className="hover:text-forest">Gallery</Link></li>
            <li><Link to="/surroundings" className="hover:text-forest">Surroundings</Link></li>
            <li><Link to="/location" className="hover:text-forest">Location</Link></li>
            <li><Link to="/contact" className="hover:text-forest">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-foreground mb-3">Address</p>
          <address className="not-italic text-muted-foreground leading-relaxed">
            22QX+463<br />
            Kandaghat<br />
            Himachal Pradesh 173222<br />
            India
          </address>
        </div>
      </div>
      <div className="mx-auto max-w-6xl mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © 2026 Parihar Niwas · Private Residence · Kandaghat, Himachal Pradesh
      </div>
    </footer>
  );
}
