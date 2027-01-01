import { Link } from "wouter";
import { ArrowRight, Camera, Mail, ShieldCheck } from "lucide-react";
import Reveal from "@/components/layout/reveal";
import ArtworkFrame from "@/components/sections/artwork-frame";
import DonateBand from "@/components/sections/donate-band";
import GiftExamples from "@/components/sections/gift-examples";
import { artworks } from "@/content/student-work";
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
    text: "Add a line about the piece if you'd like, in your child's words. We don't need their name.",
  },
  {
    icon: ShieldCheck,
    title: "We ask before we share",
    text: "Nothing goes on this site or on a wall without your permission. We'll get in touch first.",
  },
];

// The current event, reached from Events (/events). It used to live at
// /art-show; netlify.toml and App.tsx send that old address here.
export default function NeurodivergentArtShow() {
  // The poster collage and the gallery wall only appear once artwork is listed
  // in content/student-work.ts (it is empty for now).
  const poster = artworks.slice(0, 3);
  const hasArt = artworks.length > 0;

  usePageMeta({
    title: "Neurodivergent Art Show | Events | Aidea Foundation",
    description:
      "The Neurodivergent Art Show, sponsored by Aidea Foundation, a San Diego 501(c)(3) public charity. Open to neurodivergent artists, including people with autism, ADHD or Down syndrome and people who have never made art before.",
    path: "/events/neurodivergent-art-show",
  });

  return (
    <>
      {/* Exhibition-poster opening: this page's own look, not the shared title band. */}
      <header className="relative overflow-hidden border-b border-brass/25 bg-[hsl(40,33%,94%)]">
        <div
          className={`mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 ${poster.length === 3 ? "md:grid-cols-[1.1fr_1fr]" : ""}`}
        >
          <Reveal>
            <Link
              href="/events"
              className="text-xs font-semibold uppercase tracking-[0.3em] text-brass hover:text-primary"
            >
              Events &middot; Current event
            </Link>
            <h1 className="mt-6 font-serif text-[2.6rem] font-semibold leading-[0.95] text-primary sm:text-5xl md:text-7xl">
              Neurodivergent
              <br />
              <em className="font-normal text-brass">Art Show</em>
            </h1>
            <div className="mt-8 flex items-center gap-4 text-sm uppercase tracking-[0.18em] text-foreground/60">
              <span className="h-px w-10 bg-brass" />
              Presented by Aidea Foundation
            </div>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-foreground/80">
              An art show sponsored by Aidea Foundation, where neurodivergent artists present
              their work to the public. Families, teachers and neighbors come
              to see it.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              {hasArt && (
              <a
                href="#wall"
                className="inline-flex h-12 items-center bg-primary px-7 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-brass"
              >
                Walk the gallery
              </a>
              )}
              <Link
                href="/submit"
                className="inline-flex h-12 items-center border border-primary px-7 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Submit artwork for this show
              </Link>
            </div>
          </Reveal>

          {/* Three pieces pinned at angles, like a show poster. */}
          {poster.length === 3 && (
            <div className="relative mx-auto h-[420px] w-full max-w-md md:h-[480px]">
              <ArtworkFrame artwork={poster[0]} tilt={-7} bare className="absolute left-0 top-10 w-[44%]" />
              <ArtworkFrame artwork={poster[1]} tilt={4} bare delay={0.15} className="absolute right-0 top-0 w-[50%]" />
              <ArtworkFrame artwork={poster[2]} tilt={-2} bare delay={0.3} className="absolute bottom-4 left-[30%] w-[40%]" />
            </div>
          )}
        </div>
      </header>

      {/* The show itself. */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <p className="eyebrow">The show</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl">
              Student work, <em className="font-normal text-brass">shown in public</em>
            </h2>
            <span className="rule mt-6" />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
              <p>
                Showcasing student work is part of our mission. A show gives students a real
                audience for what they have made, and a chance to see their own work framed on a
                wall.
              </p>
              <p>
                We are glad to collaborate with The Artist Lab San Diego, a children's art studio
                that is a valued part of our community.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who can take part. Daniel (Dec 2026): open to neurodivergent
          artists (autism, ADHD, Down syndrome, learning differences), art
          experience or not. Not physical disabilities on their own. Daniel
          rejected the word "developmental" (reads as "still developing"). */}
      <section
        aria-labelledby="who-heading"
        className="border-y border-brass/25 bg-primary py-16 text-primary-foreground md:py-20"
      >
        <Reveal className="mx-auto max-w-3xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
            Who can take part
          </p>
          <h2 id="who-heading" className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">
            For neurodivergent artists, whether or not they've made art before
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/80">
            That includes people with autism, ADHD, Down syndrome, dyslexia and other learning
            differences. You don't need to know how to draw or paint to be in the show. If you've never tried
            making art, give it a shot. We'd love to see what you come up with.
          </p>
        </Reveal>
      </section>

      {/* On the wall: every piece we have, on a pale museum wall. */}
      {hasArt && (
      <section
        id="wall"
        aria-labelledby="wall-heading"
        className="relative scroll-mt-20 overflow-hidden border-y border-foreground/10 bg-[hsl(36,20%,90%)] py-24 md:py-32"
      >
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">On the wall</p>
            <h2 id="wall-heading" className="mt-5 text-4xl font-semibold text-primary md:text-5xl">
              From our student art show
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-foreground/70">
              Every piece here was made by a student.
            </p>
          </Reveal>

          <div className="mt-20 grid grid-cols-2 items-start gap-x-6 gap-y-16 sm:grid-cols-3 md:gap-x-12 lg:grid-cols-4">
            {artworks.map((a, i) => (
              <ArtworkFrame
                key={a.id}
                artwork={a}
                tilt={tilts[i % tilts.length]}
                delay={(i % 4) * 0.1}
                className={`mx-auto w-full max-w-[250px] ${i % 2 === 1 ? "lg:mt-12" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>
      )}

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

          <Reveal className="mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/submit"
              className="group inline-flex h-14 items-center gap-3 bg-primary px-8 text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-brass"
            >
              Submit artwork for this show
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <p className="text-muted-foreground">
              Want to help fund the next event?{" "}
              <Link href="/donate" className="font-semibold text-brass underline-offset-4 hover:underline">
                Make a gift
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <GiftExamples
        title="Picture their work on the wall"
        intro="Somewhere, a kid is finishing a painting they're proud of. Your gift could be what gets it framed and in front of a crowd."
      />

      <DonateBand title="Be the reason their work gets seen">
        Your gift helps neurodivergent students show the public what they can do, at this show
        and at the ones that follow.
      </DonateBand>
    </>
  );
}
