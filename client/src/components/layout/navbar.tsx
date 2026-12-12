import { Link, useLocation } from "wouter";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#programs", label: "Our Work" },
  { href: "#contact", label: "Contact" },
];

function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [location] = useLocation();
  const onHome = location === "/";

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
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <a {...sectionLink("#home")} className="shrink-0">
          <img src="/aidea-logo.png" alt="Aidea Foundation" className="h-10 w-auto md:h-12" />
        </a>

        <div className="flex items-center gap-4 md:gap-10">
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex items-center gap-6 md:gap-10">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    {...sectionLink(item.href)}
                    className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/70 transition-colors hover:text-primary"
                  >
                    {item.label}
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
                className="text-xs font-semibold uppercase tracking-[0.15em] text-foreground/70 hover:text-primary"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
