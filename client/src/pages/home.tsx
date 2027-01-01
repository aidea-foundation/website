import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/layout/reveal";
import Hero from "@/components/sections/hero";
import RecentPhotos from "@/components/sections/recent-photos";
import DonateBand from "@/components/sections/donate-band";
import GiftExamples from "@/components/sections/gift-examples";
import { figures } from "@/content/site";

// The home page used to hold every section, linked as /#about and so on.
// Those links are still out there, so send them to the page that replaced them.
const legacyAnchors: Record<string, string> = {
  "#about": "/about",
  "#programs": "/our-work",
  "#contact": "/contact",
};

// One heading and one plain sentence per card. The Foundation asked for no
// label-plus-title pairs here: they read as filler.
const explore = [
  {
    href: "/about",
    title: "About Us",
    text: "The kids we work with, what we do and our art shows.",
  },
  {
    href: "/our-work",
    title: "Our Work",
    text: "Kids learn science, technology, engineering, art and math by making things.",
  },
  {
    href: "/events",
    title: "Events",
    text: "Our current event, the Neurodivergent Art Show, and how to take part.",
  },
  {
    href: "/donate",
    title: "Donate",
    text: "Tax-deductible gifts help pay for our STEAM activities, educator training and art shows.",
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

      {/* The figures, as a quiet band after the hero. Supplied by the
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
          <p className="max-w-3xl font-serif text-2xl leading-snug md:text-3xl">
            Our mission is to make STEAM education work for kids with autism, ADHD and other special
            needs, kids affected by domestic violence and kids from underrepresented groups.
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
          <h2 className="sr-only">Pages on this site</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((e, i) => (
              <Reveal key={e.href} delay={i * 0.1}>
                <Link
                  href={e.href}
                  className={`group flex h-full flex-col border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    e.featured
                      ? "border-brass bg-brass text-white"
                      : "border-foreground/10 bg-white hover:border-brass"
                  }`}
                >
                  <h3 className="text-2xl font-semibold">{e.title}</h3>
                  <p className={`mt-3 flex-grow leading-relaxed ${e.featured ? "text-white/85" : "text-muted-foreground"}`}>
                    {e.text}
                  </p>
                  <ArrowRight
                    className={`mt-6 h-5 w-5 transition-transform group-hover:translate-x-1 ${e.featured ? "text-white" : "text-brass"}`}
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <GiftExamples intro="A paintbrush, a frame, a class. Small things, until a child is holding a finished piece they're proud of. How much of that happens is up to people like you." />

      <DonateBand />
    </div>
  );
}
