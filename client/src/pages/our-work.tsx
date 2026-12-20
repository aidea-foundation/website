import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import ProgramCard from "@/components/sections/program-card";
import DonateBand from "@/components/sections/donate-band";
import ArtworkFrame from "@/components/sections/artwork-frame";
import { figures } from "@/content/site";
import { artworks } from "@/content/student-work";
import { usePageMeta } from "@/lib/use-page-meta";

// Three pieces from the art show, hung in the showcase band below.
const showcase = [
  { artwork: artworks[1], tilt: -1.5 },
  { artwork: artworks[0], tilt: 1 },
  { artwork: artworks[3], tilt: -0.6 },
];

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
// `area` is the heading from the official statement; the seventh area,
// Showcasing Creativity, is the art show band further down.
const approach = [
  {
    area: "Education Outreach",
    title: "Learning starts with the hands",
    text: "Children meet science, technology, engineering, art and math by building, drawing and testing their own ideas. Activities are easy to join, so nobody has to watch from the side before they get to try.",
  },
  {
    area: "Inclusive Learning for Special Needs",
    title: "The lesson bends, not the child",
    text: "We plan around kids with autism and ADHD and kids affected by domestic violence. The pace, the room and the kind of help all change to suit the child in front of us.",
  },
  {
    area: "Support for Underrepresented Groups",
    title: "A seat for kids who rarely get one",
    text: "Many children never get a real chance at science, technology or the arts. We make room for kids from underrepresented and marginalised groups to explore those fields and do well in them.",
  },
  {
    area: "Therapeutic STEAM Activities",
    title: "Creating as a way to heal",
    text: "Making something can calm a child and give them words for feelings they can't easily say. We use STEAM activities to support emotional growth as well as skills.",
  },
  {
    area: "Cultural Preservation Through STEAM",
    title: "Art from around the world",
    text: "Lessons teach art skills and traditions from many cultures, with paint and paper as well as technology, so children learn where those traditions come from and why they matter.",
  },
  {
    area: "Professional Development in STEAM",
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
      <PageHeader
        eyebrow="Our Work"
        title={
          <>
            Every child learns differently.{" "}
            <em className="font-normal text-brass">Every child can make something worth seeing.</em>
          </>
        }
      >
        We bring hands-on science, technology, engineering, art and math to children across San
        Diego, shaped around kids who are often left out. Then we make sure what they create gets
        an audience.
      </PageHeader>

      {/* The Foundation's figures, straight after the header: proof before detail. */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
          <dl className="grid gap-8 text-center sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/15">
            {figures.map((f) => (
              <Reveal key={f.label} className="flex flex-col-reverse">
                <dt className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                  {f.label}
                </dt>
                <dd className="font-serif text-5xl font-semibold text-brass-light md:text-6xl">
                  {f.value}
                </dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-8 text-center text-sm text-primary-foreground/60">
            Counted across the programs and community events the Foundation has sponsored.
          </p>
        </div>
      </section>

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
                Our mission, <em className="font-normal text-brass">in practice</em>
              </h2>
              <span className="rule mt-6" />
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Our mission statement, Empowering Through STEAM, has seven parts. Here is what each
                one looks like when it reaches a child.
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
                  <p className="eyebrow mt-2">{a.area}</p>
                  <h3 className="mt-2 text-2xl font-semibold md:text-3xl">{a.title}</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/75">{a.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The seventh part of the mission: real student pieces from an art show,
          hung on a light wall, with a way through to the art show page. */}
      <section className="overflow-hidden py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
          <Reveal>
            <p className="eyebrow">Showcasing Creativity</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              What students make deserves an audience
            </h2>
            <span className="rule mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              The Foundation sponsors art shows where students present their work to the public.
              These pieces hung at one of them.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              For a child who is used to being described by what they find hard, standing next to
              their own painting while strangers stop to look at it is a different kind of day.
            </p>
            <Link
              href="/art-show"
              className="group mt-8 inline-flex h-12 items-center gap-3 border border-primary px-7 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Visit the art show
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>

          <div className="grid grid-cols-3 items-start gap-4 sm:gap-8">
            {showcase.map(({ artwork, tilt }, i) => (
              <ArtworkFrame
                key={artwork.image}
                artwork={artwork}
                tilt={tilt}
                delay={i * 0.12}
                className={i === 1 ? "mt-10" : undefined}
                sizes="(min-width: 768px) 220px, 30vw"
              />
            ))}
          </div>
        </div>
      </section>

      <DonateBand title="Help the next child find what they're good at">
        Your gift supports hands-on STEAM activities for children who are often left out, training
        for the educators who lead them, and the art shows where students present their work.
      </DonateBand>
    </>
  );
}
