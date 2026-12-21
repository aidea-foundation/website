import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  FileText,
  Landmark,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import Reveal from "@/components/layout/reveal";
import { usePageMeta } from "@/lib/use-page-meta";

// The About page owns credibility: who the Foundation is, its 501(c)(3)
// status, the fact sheet and how to verify it. The mission's seven points live
// on Our Work and the impact figures on Home, so they are not repeated here.
//
// Every fact on this page must be one the Foundation can stand behind. The IRS
// lists 501(c)(3) status by EIN, so the credentials can be checked by anyone.
// Do NOT add staff, board members, founding dates, awards, ratings or partner
// names unless the Foundation supplies them.

const IRS_SEARCH = "https://apps.irs.gov/app/eos/";
const EIN = "99-2695282";

const factSheet = [
  { label: "Organization", value: "Aidea Foundation" },
  { label: "Legal status", value: "501(c)(3) public charity" },
  { label: "Federal EIN", value: EIN, mono: true },
  { label: "Giving", value: "Tax-deductible to the extent allowed by law" },
  { label: "Office", value: "5965 Village Way, Suite 204, San Diego, CA 92130" },
  { label: "Email", value: "connect@aideafoundation.org" },
  { label: "Telephone", value: "858-833-2993" },
];

// Modelled on the "Financials" sections of large charities' About pages
// (charity: water, St. Jude), which list the public documents behind their
// status. Only list documents the Foundation actually has: the determination
// letter and the annual IRS returns, which a 501(c)(3) must provide on request.
const REQUEST = (doc: string) =>
  `mailto:connect@aideafoundation.org?subject=${encodeURIComponent(`Request: ${doc}`)}`;

const documents = [
  {
    title: "IRS determination letter",
    text: "The letter in which the IRS recognizes Aidea Foundation as a 501(c)(3) organization.",
    action: "Request a copy",
    href: REQUEST("IRS determination letter"),
  },
  {
    title: "Annual IRS returns (Form 990 series)",
    text: "The information return the Foundation files with the IRS each year.",
    action: "Request a copy",
    href: REQUEST("Annual IRS returns"),
  },
  {
    title: "IRS public listing",
    text: `Our entry in the IRS Tax Exempt Organization Search, under EIN ${EIN}.`,
    action: "View on IRS.gov",
    href: IRS_SEARCH,
    external: true,
  },
];

const commitments = [
  {
    icon: Landmark,
    title: "Federally recognized",
    text: "The IRS recognizes us as a 501(c)(3) public charity, and our EIN is public record.",
  },
  {
    icon: BadgeCheck,
    title: "Tax-deductible giving",
    text: "Gifts to the Foundation are tax-deductible to the extent allowed by law.",
  },
  {
    icon: MapPin,
    title: "Local and reachable",
    text: "Our office is in San Diego, and you can reach us by phone or email.",
  },
];

const label = "text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground";

export default function About() {
  usePageMeta({
    title: "About | Aidea Foundation",
    description:
      "Aidea Foundation is a San Diego 501(c)(3) public charity (EIN 99-2695282) empowering children through STEAM, with a focus on kids with autism, ADHD and other special needs.",
    path: "/about",
  });

  return (
    <>
      {/* Hero: dark, like the cover of an annual report, with the charity's
          registration set out as a certificate beside the title. */}
      <header className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 14px)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-20 md:grid-cols-[3fr_2fr] md:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              About Aidea Foundation
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] md:text-6xl">
              Fair ground for every kind of learner
            </h1>
            <span className="mt-8 block h-px w-16 bg-brass-light" />
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/80">
              We bring hands-on science, technology, engineering, art and math to children, and
              we make sure the world sees what they create.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="border border-brass-light/50 bg-white p-2 text-primary shadow-2xl">
              <div className="border border-brass/40 px-8 py-10 text-center">
                <img src="/aidea-logo.png" alt="" className="mx-auto h-12 w-auto" />
                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-brass">
                  Registered with the IRS as a
                </p>
                <p className="mt-3 font-serif text-3xl font-semibold">501(c)(3)</p>
                <p className="font-serif text-lg">Public Charity</p>
                <div className="mx-auto my-6 h-px w-24 bg-brass/50" />
                <dl className="grid grid-cols-2 gap-4 text-left text-sm">
                  <div>
                    <dt className={label}>Federal EIN</dt>
                    <dd className="mt-1 font-mono tracking-wider">{EIN}</dd>
                  </div>
                  <div>
                    <dt className={label}>Based in</dt>
                    <dd className="mt-1">San Diego, CA</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Who we are: a short mission line that hands off to Our Work for the
          full statement. */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
              Different minds, different strengths
            </h2>
            <span className="rule mt-6" />
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/80">
              <p>
                Children have different strengths, but most classrooms are set up for one kind of
                learner. We build our work around kids with autism or ADHD, kids affected by
                domestic violence and children from underrepresented groups, so the setting fits
                them. We use science, technology, engineering, art and math to help them learn,
                heal and show what they can do.
              </p>
              <p>
                We sponsor events where students present their work to the public, such as our{" "}
                <Link href="/events/autism-art-show" className="text-brass underline-offset-4 hover:underline">
                  Autism Art Show
                </Link>
                .
              </p>
            </div>
            {/* Daniel (Dec 2026): About must say we work with The Artist Lab. Keep it modest. */}
            <div className="mt-10 border border-foreground/10 bg-paper p-6 md:p-8">
              <p className="eyebrow">Working with</p>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-primary">
                The Artist Lab San Diego
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-foreground/80">
                A children's art studio and a valued part of our community. We're grateful to
                work with them.
              </p>
              <a
                href="https://theartistlabsd.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-semibold uppercase tracking-[0.12em] text-brass hover:text-primary"
              >
                Visit The Artist Lab
              </a>
            </div>
            <div className="mt-10 border-l-2 border-brass pl-6">
              <p className="font-serif text-2xl leading-snug text-primary">
                Our mission: Empowering Through STEAM.
              </p>
              <Link
                href="/our-work"
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-brass hover:text-primary"
              >
                Read the full mission on Our Work
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Accountability: the fact sheet, and how to check it in three steps. */}
      <section className="border-y border-foreground/10 bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Accountability</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              The facts, and where to check them
            </h2>
            <span className="rule mt-6" />
            <p className="mt-8 text-lg leading-relaxed text-foreground/80">
              Our 501(c)(3) status is on public record with the IRS, and we will send copies of
              our filings to anyone who asks.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-[3fr_2fr] md:gap-14">
            <Reveal>
              <div className="h-full border border-foreground/10 bg-white p-8 shadow-sm md:p-10">
                <div className="flex items-baseline justify-between border-b-2 border-primary pb-4">
                  <span className="font-serif text-2xl font-semibold text-primary">Fact sheet</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass">
                    Public record
                  </span>
                </div>
                <dl>
                  {factSheet.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 border-b border-foreground/10 py-4 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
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

            <Reveal delay={0.15} className="bg-primary p-8 text-primary-foreground md:p-10">
              <div className="flex items-baseline justify-between border-b-2 border-brass-light pb-4">
                <h3 className="font-serif text-2xl font-semibold">Financial transparency</h3>
                <FileText className="h-5 w-5 text-brass-light" aria-hidden />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-primary-foreground/70">
                Ask us for a copy, or look us up on IRS.gov.
              </p>
              <ul className="mt-4">
                {documents.map((d) => (
                  <li key={d.title} className="border-b border-white/10 py-5 last:border-b-0">
                    <p className="font-semibold">{d.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-primary-foreground/65">
                      {d.text}
                    </p>
                    <a
                      href={d.href}
                      {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brass-light hover:text-white"
                    >
                      {d.action}
                      {d.external ? (
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      ) : (
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Commitments: a ruled four-column row, no cards. */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="eyebrow">What you can expect from us</p>
          </Reveal>
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-foreground/10">
            {commitments.map((c, i) => (
              <li key={c.title} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <Reveal delay={i * 0.08}>
                  <c.icon className="h-7 w-7 text-brass" aria-hidden />
                  <h3 className="mt-5 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing: questions before giving, with the people to ask. */}
      <section className="bg-brass text-white">
        <Reveal className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[3fr_2fr] md:py-20">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Questions before you give?</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-white/85">
              Ask us anything about the Foundation, our status or how gifts are used. When you're
              ready, giving takes a minute.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:gap-8">
              <a
                href="mailto:connect@aideafoundation.org"
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Mail className="h-4 w-4 text-white/80" aria-hidden />
                connect@aideafoundation.org
              </a>
              <a href="tel:+18588332993" className="inline-flex items-center gap-2 hover:underline">
                <Phone className="h-4 w-4 text-white/80" aria-hidden />
                858-833-2993
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <Link
              href="/donate"
              className="inline-flex h-12 items-center justify-center bg-primary px-8 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-primary"
            >
              Make a donation
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center border border-white/60 px-8 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:border-white hover:bg-white/10"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
