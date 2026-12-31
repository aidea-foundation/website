import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import DonateBand from "@/components/sections/donate-band";
import { cn } from "@/lib/utils";
import { usePageMeta } from "@/lib/use-page-meta";

type Tone = "light" | "dark" | "brass";

interface Chapter {
  id: string;
  /** The heading from the official mission statement. */
  area: string;
  /** The statement's own words for this part, verbatim. */
  statement: string;
  /** What we do about it, in plain language. */
  text: string[];
  tone: Tone;
  image?: { src: string; alt: string };
}

// Our Work is the one page that walks through the Foundation's official
// mission statement, "Empowering Through STEAM" (Daniel, Dec 2026), part by
// part. `area` and `statement` are the statement's own words: keep them
// verbatim. `text` says the same thing plainly. `area` is each part's only
// heading: don't add a slogan above or below it. The texts describe the mission, not named programs: don't add activities, numbers or stories the
// Foundation hasn't given us.
const chapters: Chapter[] = [
  {
    id: "outreach",
    area: "Education Outreach",
    statement:
      "Expand STEAM education to reach every corner of the community, focusing on making learning accessible and engaging for all.",
    text: [
      "Kids build, draw and test their own ideas in science, technology, engineering, art and math. We want any kid in the community to be able to join in, whether or not they've done it before.",
    ],
    tone: "light",
    // Free stock photo by Vanessa Loring on Pexels (Pexels License, free to use;
    // pexels.com/photo/7869087), downloaded at 1600px. Robotics kits, no brand
    // logos. Not the Foundation's own: swap for a real photo when there is one.
    image: {
      src: "/images/robotics-class.jpg",
      alt: "Three students building and wiring robots together at a classroom table",
    },
  },
  {
    id: "inclusive",
    area: "Inclusive Learning for Special Needs",
    statement:
      "Tailor programs to embrace kids with Autism, ADHD, and those affected by domestic violence, ensuring an inclusive, supportive environment that caters to diverse learning needs.",
    text: [
      "We plan our programs for kids with autism or ADHD and kids affected by domestic violence. The pace, the room and the support change depending on the child.",
    ],
    tone: "dark",
  },
  {
    id: "underrepresented",
    area: "Support for Underrepresented Groups",
    statement:
      "Break barriers for underrepresented and marginalized groups, offering them opportunities to explore and excel in STEAM fields.",
    text: [
      "We want more kids from underrepresented and marginalized groups to try science, technology and the arts, and to keep going if they like it.",
    ],
    tone: "light",
    // Free stock photo by Yan Krukau on Pexels (Pexels License;
    // pexels.com/photo/8617845), 1600px, cropped to 4:3. Not the Foundation's own.
    image: {
      src: "/images/microscope-group.jpg",
      alt: "A group of students taking turns at a microscope",
    },
  },
  {
    id: "therapeutic",
    area: "Therapeutic STEAM Activities",
    statement:
      "Utilize STEAM education as a therapeutic tool to support emotional and intellectual growth, helping children heal and express themselves creatively.",
    text: [
      "Building or painting can calm a child down and help them express things that are hard to say out loud. That is part of why we use STEAM activities.",
    ],
    tone: "brass",
  },
  {
    id: "culture",
    area: "Cultural Preservation Through STEAM",
    statement:
      "Integrate cultural preservation into our STEAM curriculum, celebrating and educating about the rich tapestry of global cultures through technology and the arts.",
    text: [
      "Kids learn art skills and traditions from different cultures, and where those traditions come from. They use technology as well as paint and paper.",
    ],
    tone: "light",
    // Free stock photo by Vanessa Loring on Pexels (Pexels License;
    // pexels.com/photo/7869791), 1600px. Not the Foundation's own.
    image: {
      src: "/images/paper-craft-table.jpg",
      alt: "Students cutting and gluing colourful paper shapes at a shared table",
    },
  },
  {
    id: "educators",
    area: "Professional Development in STEAM",
    statement:
      "Invest in the continuous professional development of educators and facilitators, ensuring they are equipped with the latest skills and knowledge to inspire the next generation.",
    text: [
      "We support ongoing training for the educators and facilitators who lead our activities.",
    ],
    tone: "dark",
  },
  {
    id: "showcase",
    area: "Showcasing Creativity",
    statement:
      "Provide platforms for students to showcase their STEAM projects, offering exposure, recognition, and encouragement for their hard work and innovation.",
    text: [
      "We sponsor art shows and other events where students show their work to the public.",
      "We also work with The Artist Lab San Diego, a children's art studio and a valued part of our community.",
    ],
    tone: "light",
    // Free stock photo by Monstera Production on Pexels (Pexels License;
    // pexels.com/photo/5063475), 1600px. Stock models, not student artwork.
    // Not the Foundation's own.
    image: {
      src: "/images/watercolor-table.jpg",
      alt: "Three children painting with watercolours at a table",
    },
  },
];

const toneClasses: Record<Tone, { band: string; number: string; body: string }> = {
  light: {
    band: "bg-white",
    number: "text-primary/[0.07]",
    body: "text-foreground/80",
  },
  dark: {
    band: "bg-primary text-primary-foreground",
    number: "text-white/[0.07]",
    body: "text-primary-foreground/85",
  },
  brass: {
    band: "bg-[hsl(38,45%,90%)]",
    number: "text-brass/[0.15]",
    body: "text-foreground/80",
  },
};

function ChapterBand({ chapter, index }: { chapter: Chapter; index: number }) {
  const t = toneClasses[chapter.tone];

  const showcaseLink = chapter.id === "showcase" && (
    <Link
      href="/events/neurodivergent-art-show"
      className="group mt-8 inline-flex items-center gap-2 border-b border-brass pb-1 text-sm font-semibold uppercase tracking-[0.12em] text-primary hover:text-brass"
    >
      See the Neurodivergent Art Show
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  );
  const words = (
    <div className={cn("space-y-4 text-lg leading-relaxed md:text-xl", t.body)}>
      {chapter.text.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className={cn("relative scroll-mt-24 overflow-hidden py-16 md:py-20", t.band)}
    >
      {/* The part's number, huge and faint, behind the content. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-10 right-0 select-none font-serif text-[14rem] font-semibold leading-none md:-top-16 md:right-6 md:text-[22rem]",
          t.number,
        )}
      >
        {index + 1}
      </span>

      <div
        className={cn(
          "relative mx-auto grid max-w-6xl items-center gap-6 px-6",
          chapter.image ? "md:grid-cols-2 md:gap-16" : "md:grid-cols-[2fr_3fr] md:gap-20",
        )}
      >
        <Reveal>
          <h2
            id={`${chapter.id}-title`}
            className="text-3xl font-semibold leading-tight md:text-4xl"
          >
            {chapter.area}
          </h2>
          {chapter.image && <div className="mt-6">{words}</div>}
          {chapter.image && showcaseLink}
        </Reveal>

        {/* Pictures alternate sides so the page doesn't read as one column. */}
        <Reveal
          delay={0.12}
          className={cn(chapter.image && index % 4 === 2 && "md:order-first")}
        >
          {chapter.image ? (
            <img
              src={chapter.image.src}
              alt={chapter.image.alt}
              loading="lazy"
              className="aspect-[4/3] w-full bg-paper object-cover shadow-lg"
            />
          ) : (
            <>
              {words}
              {showcaseLink}
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export default function OurWork() {
  usePageMeta({
    title: "Our Work | Aidea Foundation",
    description:
      "Aidea Foundation's mission, Empowering Through STEAM, in seven parts: outreach, inclusive learning for kids with autism and ADHD, underrepresented groups, therapeutic STEAM, art from world cultures, educator training and showcasing student work.",
    path: "/our-work",
  });

  return (
    <>
      {/* The page opens with the official mission statement's title. */}
      <PageHeader title="Our mission: Empowering Through STEAM">
        Our mission has seven parts. The official statement is at the bottom of the page.
      </PageHeader>

      {/* An index of the seven parts: jump straight to any of them. */}
      <nav aria-label="The seven parts of our mission" className="border-b border-brass/20 bg-paper">
        <ol className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-6 py-10 sm:grid-cols-4 lg:grid-cols-7">
          {chapters.map((c, i) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group block h-full border-t-2 border-brass/30 pt-3 pr-3 transition-colors hover:border-brass"
              >
                <span className="block font-serif text-3xl font-semibold leading-none text-brass/60 transition-colors group-hover:text-brass">
                  {i + 1}
                </span>
                <span className="mt-2 block text-sm font-medium leading-snug text-primary group-hover:underline">
                  {c.area}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {chapters.map((c, i) => (
        <ChapterBand key={c.id} chapter={c} index={i} />
      ))}

      {/* The Foundation's official wording, in full. */}
      <section className="border-t border-foreground/10 bg-white py-14">
        <details className="mx-auto max-w-6xl px-6">
          <summary className="cursor-pointer font-serif text-xl font-semibold text-primary hover:text-brass">
            Read the official mission statement
          </summary>
          <ol className="mt-8 max-w-3xl list-decimal space-y-4 pl-5 leading-relaxed text-foreground/80">
            {chapters.map((c) => (
              <li key={c.id}>
                <strong className="font-semibold text-foreground">{c.area}.</strong> {c.statement}
              </li>
            ))}
          </ol>
        </details>
      </section>

      <DonateBand />
    </>
  );
}
