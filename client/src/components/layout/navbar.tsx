import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Heart, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

// The site's pages. Each one needs a route in App.tsx, a redirect in
// netlify.toml and a line in public/sitemap.xml.
const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/art-show", label: "Art Show & Submissions", also: ["/submit"] },
];

function isActive(location: string, item: (typeof navItems)[number]) {
  if (item.href === "/") return location === "/";
  return location === item.href || (item.also ?? []).includes(location);
}

/** How far down the page the visitor is (0 to 1), and whether they've scrolled at all. */
function useScrollState() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { progress, scrolled };
}

export default function Navbar() {
  const [location] = useLocation();
  const { progress, scrolled } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the phone menu whenever the page changes.
  useEffect(() => setMenuOpen(false), [location]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur transition-shadow supports-[backdrop-filter]:bg-white/85",
        (scrolled || menuOpen) && "shadow-sm",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 transition-[height] duration-300",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Aidea Foundation, home">
          <img
            src="/aidea-logo-green.png"
            alt=""
            className={cn(
              "w-auto transition-[height] duration-300",
              scrolled ? "h-10 md:h-11" : "h-12 md:h-14",
            )}
          />
          <span className="font-serif text-lg font-semibold leading-none text-primary md:text-xl">
            Aidea Foundation
          </span>
        </Link>

        <div className="flex items-center gap-3 lg:gap-10">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navItems.map((item) => {
                const active = isActive(location, item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group relative py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:text-primary",
                        active ? "text-primary" : "text-foreground/70",
                      )}
                    >
                      {item.label}
                      {/* Brass underline: grows on hover, stays on the current page. */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-brass transition-transform duration-300 group-hover:scale-x-100",
                          active ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/donate"
            aria-current={location === "/donate" ? "page" : undefined}
            className="inline-flex h-10 items-center gap-2 bg-sun px-5 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-white"
          >
            <Heart className="h-3.5 w-3.5" aria-hidden />
            Donate
          </Link>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-primary lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Phones and tablets: the page links fold into a menu under the header. */}
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="border-t lg:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-3">
            {navItems.map((item) => {
              const active = isActive(location, item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 border-b border-foreground/5 py-4 font-serif text-xl last:border-b-0",
                      active ? "text-primary" : "text-foreground/75",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn("h-px w-5 bg-brass transition-opacity", active ? "opacity-100" : "opacity-0")}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {/* Reading progress along the bottom edge of the header. */}
      <div
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brass"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
