import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/surroundings", label: "Surroundings" },
  { to: "/location", label: "Location" },
  { to: "/contact", label: "Contact" },
];

export function SiteNav({ transparent = false }: { transparent?: boolean }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !transparent || scrolled;

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div
        className={`mx-auto max-w-6xl px-5 py-3 md:py-4 flex items-center justify-between rounded-b-2xl transition-colors ${
          solid ? "glass" : "bg-transparent"
        }`}
      >
        <Link
          to="/"
          className={`font-serif text-lg md:text-xl font-semibold tracking-tight ${
            solid ? "text-forest-deep" : "text-white"
          }`}
        >
          Parihar Niwas
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`transition ${
                pathname === l.to
                  ? solid
                    ? "text-forest font-medium"
                    : "text-white font-medium"
                  : solid
                    ? "text-muted-foreground hover:text-forest"
                    : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/location"
          className="text-xs md:text-sm rounded-full bg-forest text-primary-foreground px-4 py-2 hover:bg-forest-deep transition"
        >
          Visit
        </Link>
      </div>
    </header>
  );
}
