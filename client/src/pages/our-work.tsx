import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import ProgramCard from "@/components/sections/program-card";
import DonateBand from "@/components/sections/donate-band";
import { usePageMeta } from "@/lib/use-page-meta";

// Areas of work, described from what the Foundation has told us it does
// (Dec 2026). Don't add named programs here until the Foundation confirms
// them. The photos are Unsplash stock images, not the Foundation's own.
const programs = [
  {
    title: "STEAM Learning",
    description:
      "The Foundation supports programs in science, technology, engineering, the arts and mathematics, adapted for children on the autism spectrum and with other special needs.",
    // Free Unsplash photo by stem.T4L (unsplash.com/photos/jS8o8k-rVxI): robotics / STEM class.
    image: "https://images.unsplash.com/photo-1548295484-32f0ae046422?w=1200&q=80&auto=format&fit=crop",
    imageAlt: "Children building a robot in a STEM class",
    // From the Foundation's mission statement (Daniel, Dec 12 2026).
    details:
      "Inclusive learning is at the centre of it: activities are hands-on and paced for children with autism, with ADHD, and for children affected by domestic violence. Therapeutic STEAM work supports their emotional growth as well as their skills, and the Foundation also supports the educators who teach them.",
  },
  {
    title: "Art Shows and Showcase Events",
    description:
      "The Foundation sponsors events such as art shows, where children with special needs present their work to the public. We are glad to collaborate with The Artist Lab San Diego, a children's art studio that is a valued part of our community.",
    // Art wall at an art show, photo supplied by the Foundation (Dec 2026).
    // Cropped to 2:1 and lightly enhanced for the card.
    image: "/images/art-show.jpg",
    imageAlt: "A visitor looking at student artwork hung on a gallery wall at an art show",
    details:
      "Showcasing student work is part of the Foundation's mission. A child's drawing on a gallery wall tells families, teachers and neighbours more about what that child can do than any label, and it gives the child an audience of their own.",
  },
];

// How the Foundation works, drawn from its official mission statement
// ("Empowering Through STEAM", Daniel, Dec 2026). These describe the approach,
// not named programs: don't add activities the Foundation doesn't carry out.
const approach = [
  {
    title: "Learning starts with the hands",
    text: "Children meet science, technology, engineering, art and math by building, drawing and testing their own ideas. Activities are easy to join, so nobody has to watch from the side before they get to try.",
  },
  {
    title: "The lesson bends, not the child",
    text: "We plan around kids with autism and ADHD and kids affected by domestic violence. The pace, the room and the kind of help all change to suit the child in front of us.",
  },
  {
    title: "A seat for kids who rarely get one",
    text: "Many children never get a real chance at science, technology or the arts. We make room for kids from underrepresented and marginalised groups to explore those fields and do well in them.",
  },
  {
    title: "Creating as a way to heal",
    text: "Making something can calm a child and give them words for feelings they can't easily say. We use STEAM activities to support emotional growth as well as skills.",
  },
  {
    title: "Art from around the world",
    text: "Lessons teach art skills and traditions from many cultures, with paint and paper as well as technology, so children learn where those traditions come from and why they matter.",
  },
  {
    title: "Teachers who keep learning",
    text: "A program is only as good as the person leading it. We invest in ongoing training for our educators and facilitators, so every session gets current skills and fresh ideas.",
  },
];

export default function OurWork() {
  usePageMeta({
    title: "Our Work | Aidea Foundation",
    description:
      "How Aidea Foundation brings hands-on STEAM learning to San Diego children, shaped around kids with autism, ADHD and other special needs, and the art shows where they present their work.",
    path: "/our-work",
  });

  return (
    <>
      <PageHeader eyebrow="Our Work" title="Learning by making, at every child's pace">
        We support STEAM learning across San Diego, with a focus on children who are often left
        out, and sponsor events such as art shows where students show their work.
      </PageHeader>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-20 px-6 md:space-y-28">
          {programs.map((program, i) => (
            <Reveal key={program.title}>
              <ProgramCard {...program} reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* The approach: a sticky heading on the left, numbered steps down the right. */}
      <section className="border-t border-brass/20 bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Reveal>
              <p className="eyebrow">How we work</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                Six ideas behind <em className="font-normal text-brass">every session</em>
              </h2>
              <span className="rule mt-6" />
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                The subject might be a circuit, a sculpture or a painting. The thinking behind it
                stays the same.
              </p>
            </Reveal>
          </div>

          <ol className="relative border-l border-brass/30">
            {approach.map((a, i) => (
              <li key={a.title} className="relative pb-14 pl-10 last:pb-0 md:pl-14">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-3 h-2.5 w-2.5 rounded-full bg-brass ring-4 ring-paper"
                />
                <Reveal delay={0.05}>
                  <span className="font-serif text-5xl font-semibold text-brass/35 md:text-6xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold md:text-3xl">{a.title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/75">{a.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The seventh part of the mission gets its own page. */}
      <section className="bg-primary py-16 text-primary-foreground md:py-20">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              And then we hang it on the wall
            </p>
            <p className="mt-4 font-serif text-2xl leading-snug md:text-3xl">
              What students make deserves an audience. Our art shows give them one.
            </p>
          </div>
          <Link
            href="/art-show"
            className="group inline-flex h-12 shrink-0 items-center gap-3 border border-brass-light px-7 text-xs font-semibold uppercase tracking-[0.15em] text-brass-light transition-colors hover:bg-brass-light hover:text-primary"
          >
            Visit the art show
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </section>

      <DonateBand />
    </>
  );
}
