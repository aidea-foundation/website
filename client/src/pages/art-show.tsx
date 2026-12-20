import { Link } from "wouter";
import { ArrowRight, Camera, Mail, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import ArtworkFrame from "@/components/sections/artwork-frame";
import DonateBand from "@/components/sections/donate-band";
import { artworks, showPhotos } from "@/content/student-work";
import { usePageMeta } from "@/lib/use-page-meta";

// Small, hand-picked offsets so the wall looks hung by a person.
const tilts = [-1, 0.7, -0.5, 1.1, -0.8, 0.5, 1, -0.6];

const steps = [
  {
    icon: Camera,
    title: "Take a photo",
    text: "Lay the piece flat or hang it, in daylight if you can. Shoot it straight on, with the whole piece in the frame.",
  },
  {
    icon: Mail,
    title: "Send it to us",
    text: "Add your child's first name, their age and a line about the piece, in their words if they'd like.",
  },
  {
    icon: ShieldCheck,
    title: "We ask before we share",
    text: "Nothing goes on this site or on a wall without your permission. We'll get in touch first.",
  },
];

export default function ArtShow() {
  usePageMeta({
    title: "Art Show & Submissions | Aidea Foundation",
    description:
      "Student artwork from art shows sponsored by Aidea Foundation, a San Diego 501(c)(3) public charity, and how families can submit their child's art.",
    path: "/art-show",
  });

  return (
    <>
      <PageHeader eyebrow="Art Show & Submissions" title="Where students become the artists in the room">
        The Foundation sponsors art shows where children present their work to the public.
        Families, teachers and neighbours come to look, and the kids get to be the artists
        everyone came to see.
      </PageHeader>

      {/* The show itself: two real photos from the gallery, beside the story. */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-2 md:gap-20">
          <Reveal className="relative mx-auto w-full max-w-md md:max-w-none">
            <div className="relative grid grid-cols-5 gap-4">
              <img
                src={showPhotos.visitor.image}
                alt={showPhotos.visitor.alt}
                className="col-span-3 aspect-[3/4] w-full object-cover shadow-xl"
              />
              <img
                src={showPhotos.wall.image}
                alt={showPhotos.wall.alt}
                loading="lazy"
                className="col-span-2 mt-16 aspect-[3/4] w-full object-cover shadow-xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-5 -left-5 -z-10 h-2/3 w-2/3 border border-brass/50"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow">The show</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              A label says what a child can't do. <em className="font-normal text-brass">A frame says what they can.</em>
            </h2>
            <span className="rule mt-6" />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
              <p>
                Showcasing student work is part of our mission. A drawing on a gallery wall tells
                families, teachers and neighbours more about a child than any diagnosis, and it
                gives the child an audience of their own.
              </p>
              <p>
                We are glad to collaborate with The Artist Lab San Diego, a children's art studio
                that is a valued part of our community.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* On the wall: every piece we have, on the dark gallery wall. */}
      <section
        aria-labelledby="wall-heading"
        className="relative overflow-hidden bg-[hsl(218,45%,11%)] py-24 text-white md:py-32"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% 0%, hsla(38, 70%, 60%, 0.12), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-light">
              On the wall
            </p>
            <h2 id="wall-heading" className="mt-5 text-4xl font-semibold md:text-5xl">
              From our student art show
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Leopards, limes, a city of domes and a rainbow cat. Every piece here was made by a
              student.
            </p>
          </Reveal>

          <div className="mt-20 grid grid-cols-2 items-start gap-x-6 gap-y-16 sm:grid-cols-3 md:gap-x-12 lg:grid-cols-4">
            {artworks.map((a, i) => (
              <ArtworkFrame
                key={a.image}
                artwork={a}
                dark
                tilt={tilts[i % tilts.length]}
                delay={(i % 4) * 0.1}
                className={`mx-auto w-full max-w-[200px] ${i % 2 === 1 ? "lg:mt-12" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Submissions. */}
      <section id="submissions" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Submissions</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Is your child an artist?</h2>
            <span className="rule mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We'd love to see what they've made. Send us their artwork and it could be shown here
              or at a future event.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px bg-foreground/10 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="bg-white p-8 md:p-10">
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-4xl font-semibold text-brass/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <s.icon className="h-5 w-5 text-brass" aria-hidden />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <Link
              href="/submit"
              className="group inline-flex h-14 items-center gap-3 bg-primary px-8 text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-brass"
            >
              Submit artwork
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </section>

      <DonateBand title="Help fund the next show">
        Every show puts more children's work in front of the people who need to see it.
      </DonateBand>
    </>
  );
}
