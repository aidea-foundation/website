import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/layout/reveal";

// The seven parts of the Foundation's official mission statement,
// "Empowering Through STEAM" (supplied by Daniel, Dec 2026). Headings are the
// statement's own; each line is a short plain-language version of its text.
// Keep this in step with the statement, and don't add parts it doesn't have.
const pillars = [
  {
    title: "Education Outreach",
    text: "Bringing STEAM education to every corner of the community, accessible and engaging for all.",
  },
  {
    title: "Inclusive Learning for Special Needs",
    text: "Programs tailored for kids with autism and ADHD, and kids affected by domestic violence.",
  },
  {
    title: "Support for Underrepresented Groups",
    text: "Breaking barriers so underrepresented and marginalised children can explore and excel in STEAM.",
  },
  {
    title: "Therapeutic STEAM Activities",
    text: "Using STEAM as a tool for emotional and intellectual growth, helping children heal and express themselves.",
  },
  {
    title: "Cultural Preservation Through STEAM",
    text: "Celebrating and teaching the world's cultures through technology and the arts.",
  },
  {
    title: "Professional Development in STEAM",
    text: "Investing in the continuous training of our educators and facilitators.",
  },
  {
    title: "Showcasing Creativity",
    text: "Giving students platforms to present their projects and earn recognition for their work.",
  },
];

export default function MissionPillars() {
  return (
    <section aria-labelledby="mission-heading" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Our Mission</p>
            <h2 id="mission-heading" className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              Empowering Through STEAM
            </h2>
            <span className="rule mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Seven commitments guide everything the Foundation does, from the first lesson to the
              gallery wall.
            </p>
            <Link
              href="/our-work"
              className="group mt-8 inline-flex items-center gap-2 border-b border-brass pb-1 text-sm font-semibold uppercase tracking-[0.12em] text-primary hover:text-brass"
            >
              How we put it into practice
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>

          <ol className="grid gap-px bg-foreground/10 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <li
                key={p.title}
                className={`bg-white p-7 transition-colors hover:bg-paper ${
                  i === pillars.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="font-serif text-sm font-semibold text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
