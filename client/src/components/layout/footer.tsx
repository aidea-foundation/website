import { Link } from "wouter";

const links = [
  { href: "/about", label: "About" },
  { href: "/our-work", label: "Our Work" },
  { href: "/art-show", label: "Art Show & Submissions" },
  { href: "/submit", label: "Submit Artwork" },
  { href: "/contact", label: "Contact" },
  { href: "/donate", label: "Donate" },
  { href: "/stay-in-the-loop", label: "Stay in the Loop" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-semibold">Aidea Foundation</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
              A 501(c)(3) public charity based in San Diego, California.
              <br />
              EIN 99-2695282
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Pages
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60">
              Contact
            </h4>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed">
              <a href="mailto:connect@aideafoundation.org" className="block hover:underline">
                connect@aideafoundation.org
              </a>
              <a href="tel:+18588332993" className="block hover:underline">
                858-833-2993
              </a>
              <span className="block">5965 Village Way, Suite 204</span>
              <span className="block">San Diego, CA 92130</span>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/20 pt-6 text-xs text-primary-foreground/60">
          &copy; {new Date().getFullYear()} Aidea Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
