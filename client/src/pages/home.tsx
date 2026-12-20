import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/layout/reveal";
import Hero from "@/components/sections/hero";
import StudentSpotlight from "@/components/sections/student-spotlight";
import RecentPhotos from "@/components/sections/recent-photos";
import { figures } from "@/content/site";

// The home page used to hold every section, linked as /#about and so on.
// Those links are still out there, so send them to the page that replaced them.
const legacyAnchors: Record<string, string> = {
  "#about": "/about",
  "#programs": "/our-work",
  "#contact": "/contact",
};

const explore = [
  {
    href: "/about",
    eyebrow: "About Us",
    title: "Who we are",
    text: "A registered San Diego charity built around the children who most often get left out.",
  },
  {
    href: "/our-work",
    eyebrow: "Our Work",
    title: "How we teach",
    text: "Hands-on science, technology, engineering, art and math, paced for each child.",
  },
  {
    href: "/art-show",
    eyebrow: "Art Show & Submissions",
    title: "See the show",
    text: "Walk the gallery wall, and find out how to share your own child's artwork.",
  },
  {
    href: "/donate",
    eyebrow: "Donate",
    title: "Give today",
    text: "A tax-deductible gift puts STEAM, and a stage, within reach of more children.",
    featured: true,
  },
];

export default function Home() {
  const [, navigate] = useLocation();

  useEffect(() => {
    const target = legacyAnchors[window.location.hash];
    if (target) navigate(target, { replace: true });
  }, [navigate]);

  return (
    <div className="w-full">
      <Hero />

      <StudentSpotlight />

      {/* The figures, as a quiet band after the spotlight. Supplied by the
          Foundation (Daniel, Dec 2026); see content/site.tsx. */}
      <section aria-label="Our reach" className="border-b border-brass/20 bg-paper">
        <Reveal className="mx-auto grid max-w-6xl divide-y divide-brass/20 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {figures.map((f) => (
            <div key={f.label} className="py-10 text-center sm:py-14">
              <p className="font-serif text-5xl font-semibold text-primary md:text-6xl">{f.value}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                {f.label}
              </p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* One line of the mission; the full statement lives on Our Work. */}
      <section className="bg-primary text-primary-foreground">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between md:py-20">
          <p className="max-w-3xl font-serif text-2xl leading-snug md:text-4xl">
            Our mission is <em className="text-brass-light">Empowering Through STEAM</em>: hands-on
            learning that reaches every child, especially the ones most often left out.
          </p>
          <Link
            href="/our-work"
            className="group inline-flex shrink-0 items-center gap-2 border-b border-brass-light pb-1 text-sm font-semibold uppercase tracking-[0.12em] text-brass-light hover:text-white"
          >
            Read our mission
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </section>

      <RecentPhotos />

      <section className="border-t border-foreground/10 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Explore</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Get to know the Foundation</h2>
            <span className="rule mt-6" />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((e, i) => (
              <Reveal key={e.href} delay={i * 0.1}>
                <Link
                  href={e.href}
                  className={`group flex h-full flex-col border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    e.featured
                      ? "border-sun bg-sun text-primary"
                      : "border-foreground/10 bg-white hover:border-brass"
                  }`}
                >
                  <p className={e.featured ? "text-xs font-semibold uppercase tracking-[0.2em] text-primary/80" : "eyebrow"}>
                    {e.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold">{e.title}</h3>
                  <p className={`mt-3 flex-grow leading-relaxed ${e.featured ? "text-primary/85" : "text-muted-foreground"}`}>
                    {e.text}
                  </p>
                  <ArrowRight
                    className={`mt-6 h-5 w-5 transition-transform group-hover:translate-x-1 ${e.featured ? "text-primary" : "text-brass"}`}
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
