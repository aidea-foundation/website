import { Link } from "wouter";
import { ArrowRight, Heart } from "lucide-react";
import Reveal from "@/components/layout/reveal";
import ArtworkFrame from "@/components/sections/artwork-frame";
import { artwork } from "@/content/student-work";

// Five pieces hung salon-style on a dark gallery wall. Each entry places one
// piece on a 12-column grid (desktop) and nudges it up or down so the wall
// doesn't read as a spreadsheet.
const hang = [
  { id: "giraffes", col: "md:col-span-3", offset: "md:mt-0", tilt: -1.2 },
  { id: "colourful-tiger", col: "md:col-span-3", offset: "md:mt-28", tilt: 0.8 },
  { id: "rainbow-dog", col: "md:col-span-2", offset: "md:mt-8", tilt: -0.7 },
  { id: "balloon-house", col: "md:col-span-2", offset: "md:mt-36", tilt: 1.1 },
  { id: "portrait-in-oils", col: "md:col-span-2", offset: "md:mt-4", tilt: -0.5 },
];

export default function StudentSpotlight() {
  return (
    <section
      aria-labelledby="spotlight-heading"
      className="relative overflow-hidden bg-[hsl(218,45%,11%)] py-24 text-white md:py-32"
    >
      {/* Faint warm glow across the top of the wall, like gallery lighting. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60%]"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, hsla(38, 70%, 60%, 0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brass-light">
            Student Spotlight
          </p>
          <h2
            id="spotlight-heading"
            className="mt-6 text-4xl font-semibold leading-[1.1] md:text-[3.5rem]"
          >
            Every child has something
            <br className="hidden md:block" />{" "}
            <em className="font-normal text-brass-light">worth hanging on the wall.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/75">
            These pieces were made by students and shown at an art show sponsored by Aidea
            Foundation. For a child who is used to being described by what they find hard, a
            gallery wall says something different: <em className="text-white">look what I made.</em>
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-12 md:gap-x-10">
          {hang.map((h, n) => (
            <ArtworkFrame
              key={h.id}
              artwork={artwork(h.id)}
              tilt={h.tilt}
              dark
              delay={n * 0.12}
              className={`${h.col} ${h.offset} ${n === 0 ? "col-span-2 mx-auto w-3/4 md:w-full" : ""}`}
            />
          ))}
        </div>

        {/* The ask: turn admiration into a gift while the work is on screen. */}
        <Reveal className="mt-24 grid items-center gap-10 border-t border-white/15 pt-14 md:grid-cols-[3fr_2fr] md:gap-16">
          <div>
            <p className="font-serif text-2xl leading-snug text-white md:text-3xl">
              When a child's work goes up on a wall, their family sees it, their teachers see it,
              and most of all, <span className="text-brass-light">the child sees it.</span>
            </p>
            <p className="mt-5 leading-relaxed text-white/65">
              Your gift brings hands-on STEAM and art to more children, and keeps putting on shows
              where these kids are the artists everyone came to see.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <Link
              href="/donate"
              className="group inline-flex h-14 items-center justify-center gap-3 bg-brass px-8 text-sm font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-brass-light hover:text-primary"
            >
              <Heart className="h-4 w-4" aria-hidden />
              Put the next piece on the wall
            </Link>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:justify-between">
              <Link
                href="/art-show"
                className="group inline-flex items-center gap-2 text-white/80 hover:text-white"
              >
                See the whole show
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
              <Link
                href="/submit"
                className="group inline-flex items-center gap-2 text-white/80 hover:text-white"
              >
                Submit your child's artwork
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
