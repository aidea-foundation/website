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
  /** Our plain-language headline for it. */
  title: string;
  /** What it means for a child, in plain language. */
  text: string[];
  tone: Tone;
  image?: { src: string; alt: string };
}

// Our Work is the one page that walks through the Foundation's official
// mission statement, "Empowering Through STEAM" (Daniel, Dec 2026), part by
// part. `area` and `statement` are the statement's own words: keep them
// verbatim. `title` and `text` explain each part plainly. They describe the
// mission, not named programs: don't add activities, numbers or stories the
// Foundation hasn't given us.
const chapters: Chapter[] = [
  {
    id: "outreach",
    area: "Education Outreach",
    statement:
      "Expand STEAM education to reach every corner of the community, focusing on making learning accessible and engaging for all.",
    title: "Learning starts with the hands",
    text: [
      "Children meet science, technology, engineering, art and math by building, drawing and testing their own ideas.",
      "Activities are easy to join, wherever a child is starting from.",
    ],
    tone: "light",
    // Free Unsplash photo by stem.T4L (unsplash.com/photos/jS8o8k-rVxI): robotics / STEM class.
    // Stock, not the Foundation's own: swap for a real photo when there is one.
    image: {
      src: "https://images.unsplash.com/photo-1548295484-32f0ae046422?w=1200&q=80&auto=format&fit=crop",
      alt: "Children building a robot in a STEM class",
    },
  },
  {
    id: "inclusive",
    area: "Inclusive Learning for Special Needs",
    statement:
      "Tailor programs to embrace kids with Autism, ADHD, and those affected by domestic violence, ensuring an inclusive, supportive environment that caters to diverse learning needs.",
    title: "Lessons that fit how each child learns",
    text: [
      "Kids with autism or ADHD have real strengths that a typical classroom often isn't set up to use. Kids affected by domestic violence may need a calmer, more predictable space.",
      "So we change the pace, the room and the kind of support to suit each child.",
    ],
    tone: "dark",
  },
  {
    id: "underrepresented",
    area: "Support for Underrepresented Groups",
    statement:
      "Break barriers for underrepresented and marginalized groups, offering them opportunities to explore and excel in STEAM fields.",
    title: "Room for everyone in STEAM",
    text: [
      "Who gets into science, technology and the arts still depends a lot on background and circumstance.",
      "We work to remove those barriers, so kids from underrepresented and marginalized groups can explore these fields and do well in them.",
    ],
    tone: "light",
  },
  {
    id: "therapeutic",
    area: "Therapeutic STEAM Activities",
    statement:
      "Utilize STEAM education as a therapeutic tool to support emotional and intellectual growth, helping children heal and express themselves creatively.",
    title: "Making something can help a child heal",
    text: [
      "Building or painting can calm a child and give them a way to say what is hard to put into words.",
      "We use STEAM activities to support emotional growth as well as skills.",
    ],
    tone: "brass",
  },
  {
    id: "culture",
    area: "Cultural Preservation Through STEAM",
    statement:
      "Integrate cultural preservation into our STEAM curriculum, celebrating and educating about the rich tapestry of global cultures through technology and the arts.",
    title: "Art from around the world",
    text: [
      "Lessons teach art skills and traditions from many cultures, with paint and paper as well as technology.",
      "Children learn where those traditions come from and why they are worth keeping alive.",
    ],
    tone: "light",
  },
  {
    id: "educators",
    area: "Professional Development in STEAM",
    statement:
      "Invest in the continuous professional development of educators and facilitators, ensuring they are equipped with the latest skills and knowledge to inspire the next generation.",
    title: "Teachers who keep learning",
    text: [
      "A program is only as good as the person leading it.",
      "We invest in ongoing training for our educators and facilitators, so every session gets current skills and fresh ideas.",
    ],
    tone: "dark",
  },
  {
    id: "showcase",
    area: "Showcasing Creativity",
    statement:
      "Provide platforms for students to showcase their STEAM projects, offering exposure, recognition, and encouragement for their hard work and innovation.",
    title: "Then we hang it on the wall",
    text: [
      "The Foundation sponsors art shows and other events where students present their work to the public.",
      "We are glad to collaborate with The Artist Lab San Diego, a children's art studio that is a valued part of our community.",
    ],
    tone: "light",
    // Art wall at an art show, photo supplied by the Foundation (Dec 2026).
    image: {
      src: "/images/art-show.jpg",
      alt: "A visitor looking at student artwork hung on a gallery wall at an art show",
    },
  },
];

const toneClasses: Record<Tone, { band: string; number: string; eyebrow: string; quote: string; body: string }> = {
  light: {
    band: "bg-white",
    number: "text-primary/[0.07]",
    eyebrow: "text-brass",
    quote: "border-brass text-foreground/70",
    body: "text-foreground/80",
  },
  dark: {
    band: "bg-primary text-primary-foreground",
    number: "text-white/[0.07]",
    eyebrow: "text-brass-light",
    quote: "border-brass-light text-primary-foreground/70",
    body: "text-primary-foreground/85",
  },
  brass: {
    band: "bg-[hsl(38,45%,90%)]",
    number: "text-brass/[0.15]",
    eyebrow: "text-brass",
    quote: "border-brass text-foreground/70",
    body: "text-foreground/80",
  },
};

function ChapterBand({ chapter, index }: { chapter: Chapter; index: number }) {
  const t = toneClasses[chapter.tone];
  const flip = index % 2 === 1;

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className={cn("relative scroll-mt-24 overflow-hidden py-20 md:py-28", t.band)}
    >
      {/* The part's number, huge and faint, behind the content. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-10 select-none font-serif text-[14rem] font-semibold leading-none md:-top-16 md:text-[22rem]",
          flip ? "left-0 md:left-6" : "right-0 md:right-6",
          t.number,
        )}
      >
        {index + 1}
      </span>

      <div
        className={cn(
          "relative mx-auto grid max-w-6xl items-center gap-12 px-6",
          chapter.image ? "md:grid-cols-2 md:gap-16" : "md:grid-cols-[2fr_3fr] md:gap-20",
        )}
      >
        <Reveal className={cn(flip && "md:order-2")}>
          <p className={cn("text-xs font-semibold uppercase tracking-[0.2em]", t.eyebrow)}>
            Part {index + 1} of 7 · {chapter.area}
          </p>
          <h2
            id={`${chapter.id}-title`}
            className="mt-4 text-3xl font-semibold leading-tight md:text-5xl"
          >
            {chapter.title}
          </h2>
          {!chapter.image && (
            <blockquote className={cn("mt-8 border-l-2 pl-5 font-serif text-lg italic leading-relaxed", t.quote)}>
              “{chapter.statement}”
            </blockquote>
          )}
        </Reveal>

        <Reveal delay={0.12} className={cn(flip && "md:order-1")}>
          {chapter.image ? (
            <>
              <img
                src={chapter.image.src}
                alt={chapter.image.alt}
                loading="lazy"
                className="aspect-[4/3] w-full bg-paper object-cover shadow-lg"
              />
              <blockquote className={cn("mt-8 border-l-2 pl-5 font-serif text-lg italic leading-relaxed", t.quote)}>
                “{chapter.statement}”
              </blockquote>
            </>
          ) : null}
          <div className={cn("space-y-4 text-lg leading-relaxed md:text-xl", t.body, chapter.image && "mt-6")}>
            {chapter.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {chapter.id === "showcase" && (
            <Link
              href="/art-show"
              className="group mt-8 inline-flex items-center gap-2 border-b border-brass pb-1 text-sm font-semibold uppercase tracking-[0.12em] text-primary hover:text-brass"
            >
              Visit the art show
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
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
      <PageHeader eyebrow="Our Work" title="Empowering Through STEAM">
        Our mission has seven parts. Each one is below, in the statement's own words, with what it
        looks like in practice.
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

      <DonateBand title="Help bring all seven to more children">
        Your gift supports hands-on STEAM activities, training for the educators who lead them,
        and the art shows where students present their work.
      </DonateBand>
    </>
  );
}
