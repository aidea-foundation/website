import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Our Work" },
  { href: "#contact", label: "Contact" },
];

function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  // Keep the address bar in step, so the section can be linked to or bookmarked.
  history.replaceState(null, "", href === "#home" ? "/" : href);
}

/**
 * On the home page: which section is in the middle of the screen, how far down
 * the page the visitor is (0 to 1), and whether they have scrolled at all.
 */
function useScrollState(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setActive(null);
      setProgress(0);
      return;
    }
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 8);

      // The active section is the last one whose top is above the middle of the screen.
      const middle = window.innerHeight / 2;
      let current: string | null = null;
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (el && el.getBoundingClientRect().top <= middle) current = item.href;
      }
      // At the very bottom, the last section counts even if it's short.
      if (max > 0 && window.scrollY >= max - 2) current = navItems[navItems.length - 1].href;
      setActive(current);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);

  return { active, progress, scrolled };
}

export default function Navbar() {
  const [location] = useLocation();
  const onHome = location === "/";
  const { active, progress, scrolled } = useScrollState(onHome);

  // On the home page the links scroll to a section. On any other page (the
  // donate page) they load the home page at that section instead.
  function sectionLink(href: string) {
    return {
      href: onHome ? href : `/${href}`,
      onClick: (e: React.MouseEvent) => {
        if (!onHome) return;
        e.preventDefault();
        scrollToSection(href);
      },
    };
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur transition-shadow supports-[backdrop-filter]:bg-white/80",
        scrolled && "shadow-sm",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 transition-[height] duration-300",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <a {...sectionLink("#home")} className="shrink-0">
          <img
            src="/aidea-logo.png"
            alt="Aidea Foundation"
            className={cn(
              "w-auto transition-[height] duration-300",
              scrolled ? "h-9 md:h-10" : "h-10 md:h-12",
            )}
          />
        </a>

        <div className="flex items-center gap-4 md:gap-10">
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex items-center gap-6 md:gap-10">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    {...sectionLink(item.href)}
                    aria-current={active === item.href ? "location" : undefined}
                    className={cn(
                      "group relative py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:text-primary",
                      active === item.href ? "text-primary" : "text-foreground/70",
                    )}
                  >
                    {item.label}
                    {/* Brass underline: grows on hover, stays for the section in view. */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-brass transition-transform duration-300 group-hover:scale-x-100",
                        active === item.href ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/donate"
            aria-current={location === "/donate" ? "page" : undefined}
            className="inline-flex h-10 items-center bg-brass px-5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-primary"
          >
            Donate
          </Link>
        </div>
      </div>

      {/* Phones: the section links don't fit beside the logo and Donate. */}
      <nav aria-label="Sections" className="border-t sm:hidden">
        <ul className="mx-auto flex max-w-6xl justify-around px-6 py-3">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                {...sectionLink(item.href)}
                aria-current={active === item.href ? "location" : undefined}
                className={cn(
                  "border-b-2 pb-1 text-xs font-semibold uppercase tracking-[0.15em] hover:text-primary",
                  active === item.href
                    ? "border-brass text-primary"
                    : "border-transparent text-foreground/70",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Reading progress along the bottom edge of the header (home page only). */}
      {onHome && (
        <div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brass"
          style={{ transform: `scaleX(${progress})` }}
        />
      )}
    </header>
  );
}
