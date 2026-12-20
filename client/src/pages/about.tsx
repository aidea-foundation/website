import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  FileText,
  Landmark,
  MapPin,
} from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import DonateBand from "@/components/sections/donate-band";
import { figures } from "@/content/site";
import { showPhotos } from "@/content/student-work";
import { usePageMeta } from "@/lib/use-page-meta";

// Every fact on this page must be one the Foundation can stand behind. The
// IRS lists 501(c)(3) status by EIN, so the credentials can be checked by
// anyone. Do NOT add staff, board members, founding dates, awards, ratings or
// partner names here unless the Foundation supplies them.

const IRS_SEARCH = "https://apps.irs.gov/app/eos/";

// The short strip under the title: the four things a careful donor checks first.
const credentials = [
  { label: "Tax status", value: "501(c)(3) public charity" },
  { label: "Federal EIN", value: "99-2695282", mono: true },
  { label: "Based in", value: "San Diego, California" },
  { label: "Gifts", value: "Tax-deductible" },
];

const factSheet = [
  { label: "Organization", value: "Aidea Foundation" },
  { label: "Legal status", value: "501(c)(3) public charity" },
  { label: "Federal EIN", value: "99-2695282", mono: true },
  { label: "Giving", value: "Tax-deductible to the extent allowed by law" },
  {
    label: "Office",
    value: "5965 Village Way, Suite 204, San Diego, CA 92130",
  },
  { label: "Email", value: "connect@aideafoundation.org" },
  { label: "Telephone", value: "858-833-2993" },
];

const commitments = [
  {
    icon: Landmark,
    title: "Federally recognized",
    text: "Aidea Foundation is a registered 501(c)(3) public charity. Our status and EIN are public record, and anyone can check them with the IRS.",
  },
  {
    icon: BadgeCheck,
    title: "Tax-deductible giving",
    text: "Because we are a public charity, gifts to the Foundation are tax-deductible to the extent allowed by law.",
  },
  {
    icon: FileText,
    title: "Open records",
    text: "Copies of our IRS determination letter and annual returns are available to anyone who asks, as federal law requires of every charity.",
  },
  {
    icon: MapPin,
    title: "Local and reachable",
    text: "We have an office in San Diego, a phone number and an email address, and families and donors can contact us directly.",
  },
];

// The Foundation's official mission statement, word for word as Daniel supplied
// it (Dec 20 2026). Keep the wording exact: this is the Foundation's own text.
const MISSION_TITLE = "Empowering Through STEAM";
const mission = [
  {
    title: "Education Outreach",
    text: "Expand STEAM education to reach every corner of the community, focusing on making learning accessible and engaging for all.",
  },
  {
    title: "Inclusive Learning for Special Needs",
    text: "Tailor programs to embrace kids with Autism, ADHD, and those affected by domestic violence, ensuring an inclusive, supportive environment that caters to diverse learning needs.",
  },
  {
    title: "Support for Underrepresented Groups",
    text: "Break barriers for underrepresented and marginalized groups, offering them opportunities to explore and excel in STEAM fields.",
  },
  {
    title: "Therapeutic STEAM Activities",
    text: "Utilize STEAM education as a therapeutic tool to support emotional and intellectual growth, helping children heal and express themselves creatively.",
  },
  {
    title: "Cultural Preservation Through STEAM",
    text: "Integrate cultural preservation into our STEAM curriculum, celebrating and educating about the rich tapestry of global cultures through technology and the arts.",
  },
  {
    title: "Professional Development in STEAM",
    text: "Invest in the continuous professional development of educators and facilitators, ensuring they are equipped with the latest skills and knowledge to inspire the next generation.",
  },
  {
    title: "Showcasing Creativity",
    text: "Provide platforms for students to showcase their STEAM projects, offering exposure, recognition, and encouragement for their hard work and innovation.",
  },
];

export default function About() {
  usePageMeta({
    title: "About | Aidea Foundation",
    description:
      "Aidea Foundation is a San Diego 501(c)(3) public charity (EIN 99-2695282) empowering children through STEAM, with a focus on kids with autism, ADHD and other special needs.",
    path: "/about",
  });

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="A registered charity for the kids who get overlooked"
      >
        Aidea Foundation is a San Diego nonprofit. We bring hands-on science,
        technology, engineering, art and math to children, and we make sure the
        world sees what they create.
      </PageHeader>

      {/* Credentials strip: reads like the masthead of an annual report. */}
      <section
        aria-label="Credentials"
        className="border-b border-foreground/10 bg-white"
      >
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-6 md:grid-cols-4">
          {credentials.map((c, i) => (
            <div
              key={c.label}
              className={
                "py-7 md:px-8 md:py-8 " +
                (i % 2 === 1 ? "pl-6 border-l border-foreground/10 " : "") +
                (i >= 2 ? "border-t border-foreground/10 md:border-t-0 " : "") +
                (i === 2 ? "md:border-l md:border-foreground/10 " : "") +
                (i === 0 ? "md:pl-0" : "")
              }
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {c.label}
              </dt>
              <dd
                className={
                  "mt-2 text-primary " +
                  (c.mono
                    ? "font-mono text-lg tracking-wider"
                    : "font-serif text-lg md:text-xl")
                }
              >
                {c.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Who we are, beside a photo from one of the Foundation's art shows. */}
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[3fr_2fr] md:gap-20">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Every child has abilities worth seeing
            </h2>
            <span className="rule mt-6" />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
              <p>
                Our mission is empowering children through STEAM. We want
                hands-on science, technology, engineering, art and math to reach
                every part of our community, and to be something every child can
                enjoy.
              </p>
              <p>
                We put particular care into children who are often left out:
                kids with autism or ADHD, kids affected by domestic violence,
                and children from underrepresented and marginalized groups. For
                many of them, making things is also a way to heal and to express
                themselves.
              </p>
              <p>
                We also invest in the educators who lead our activities, and we
                make sure students' work gets seen, through art shows and other
                events where they present what they have made. We are glad to
                collaborate with The Artist Lab San Diego, a children's art
                studio that is a valued part of our community.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <figure className="mx-auto max-w-sm">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -right-4 -top-4 h-full w-full border border-brass/50"
                />
                <img
                  src={showPhotos.visitor.image}
                  alt={showPhotos.visitor.alt}
                  className="relative aspect-[3/4] w-full object-cover shadow-lg"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                Student artwork on display at an art show sponsored by the
                Foundation.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* The official mission statement, in full. */}
      <section className="border-t border-foreground/10 bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Our mission statement</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              {MISSION_TITLE}
            </h2>
            <span className="rule mt-6" />
          </Reveal>
          <ol className="mt-14 grid gap-x-16 md:grid-cols-2">
            {mission.map((m, i) => (
              <li key={m.title} className="border-t border-foreground/15">
                <Reveal delay={(i % 2) * 0.08} className="flex gap-6 py-8">
                  <span
                    className="font-serif text-2xl font-semibold text-brass"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-primary">
                      {m.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-foreground/75">
                      {m.text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Impact figures on a dark band. */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <dl className="grid gap-10 text-center md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/15">
            {figures.map((f, i) => (
              <Reveal
                key={f.label}
                delay={i * 0.1}
                className="flex flex-col-reverse"
              >
                <dt className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
                  {f.label}
                </dt>
                <dd className="font-serif text-5xl font-semibold text-brass-light md:text-6xl">
                  {f.value}
                </dd>
              </Reveal>
            ))}
          </dl>
          <p className="mt-10 text-center text-sm text-primary-foreground/60">
            Counted across the programs and community events the Foundation has
            sponsored.
          </p>
        </div>
      </section>

      {/* Accountability: the facts a careful donor looks for, laid out like a fact sheet. */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[2fr_3fr] md:gap-20">
          <Reveal>
            <p className="eyebrow">Accountability</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              Official, registered, and open about it.
            </h2>
            <span className="rule mt-6" />
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              Giving to a charity is an act of trust. These are the facts behind
              ours, and every one of them can be checked.
            </p>
            <a
              href={IRS_SEARCH}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex h-12 items-center gap-2 bg-primary px-6 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-brass"
            >
              Verify us with the IRS
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Search EIN <span className="font-mono">99-2695282</span> in the
              IRS Tax Exempt Organization Search.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="border border-foreground/10 bg-white p-8 shadow-sm md:p-10">
              <div className="flex items-baseline justify-between border-b-2 border-primary pb-4">
                <span className="font-serif text-2xl font-semibold text-primary">
                  Fact sheet
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass">
                  Public record
                </span>
              </div>
              <dl>
                {factSheet.map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 border-b border-foreground/10 py-4 last:border-b-0 sm:grid-cols-[10rem_1fr] sm:gap-6"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd
                      className={
                        row.mono
                          ? "font-mono text-lg tracking-wider text-primary"
                          : "font-serif text-lg text-primary"
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 0.08}
              className="border-t-2 border-brass bg-white p-7 shadow-sm"
            >
              <c.icon className="h-6 w-6 text-brass" aria-hidden />
              <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {c.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Where to go next. */}
      <section className="py-20 md:py-24">
        <Reveal className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
          {[
            {
              href: "/our-work",
              eyebrow: "Our Work",
              title: "See how we teach",
              text: "Hands-on STEAM, shaped around each child, and the people who lead it.",
            },
            {
              href: "/contact",
              eyebrow: "Contact",
              title: "Talk to us",
              text: "Families, educators, partners and donors: we'd like to hear from you.",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group border border-foreground/10 bg-white p-8 transition-colors hover:border-brass md:p-10"
            >
              <p className="eyebrow">{card.eyebrow}</p>
              <h3 className="mt-3 flex items-center gap-2 text-2xl font-semibold">
                {card.title}
                <ArrowRight
                  className="h-5 w-5 text-brass transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {card.text}
              </p>
            </Link>
          ))}
        </Reveal>
      </section>

      <DonateBand />
    </>
  );
}
