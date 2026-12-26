import { Link } from "wouter";
import Reveal from "@/components/layout/reveal";
import { usePageMeta } from "@/lib/use-page-meta";

// The About page says who the Foundation is, the kids it works with and what it
// does; its nonprofit registration is one section near the end, not the subject
// of the page (Daniel, Dec 2026). The mission's seven parts live on Our Work and
// the impact figures on Home, so they are not repeated here.
//
// One heading per section: no small label above it and no slogan under it.
//
// Every fact on this page must be one the Foundation can stand behind. Do NOT
// add staff, board members, founding dates, awards, ratings or partner names
// unless the Foundation supplies them.

const EIN = "99-2695282";
const IRS_SEARCH = "https://apps.irs.gov/app/eos/";
// The two documents a 501(c)(3) must provide on request.
const RECORDS_REQUEST = `mailto:connect@aideafoundation.org?subject=${encodeURIComponent(
  "Request: IRS determination letter and annual returns",
)}`;

const link = "text-brass underline underline-offset-4 hover:text-primary";

const sections = [
  {
    title: "The kids we work with",
    body: (
      <p>
        Our programs are for kids with autism, ADHD and other special needs, kids affected by
        domestic violence and kids from underrepresented groups. We change the pace, the room and
        the kind of support to suit the child.
      </p>
    ),
  },
  {
    title: "What we do",
    body: (
      <>
        <p>
          Kids build, draw and test their own ideas. Some of our activities are therapeutic, and
          some teach art traditions from around the world. We also support training for the
          educators who lead them.
        </p>
        <p>
          <Link href="/our-work" className={link}>
            Read our full mission
          </Link>
        </p>
      </>
    ),
  },
  {
    title: "Events",
    body: (
      <p>
        We sponsor events where students show their work to the public, such as our Autism Art
        Show.{" "}
        <Link href="/events/autism-art-show" className={link}>
          About the Autism Art Show
        </Link>
      </p>
    ),
  },
  {
    // Daniel (Dec 2026): About must say we work with The Artist Lab. Keep it modest.
    title: "The Artist Lab San Diego",
    body: (
      <p>
        We're grateful to work with{" "}
        <a href="https://theartistlabsd.com" target="_blank" rel="noopener noreferrer" className={link}>
          The Artist Lab
        </a>
        , a children's art studio and a valued part of our community.
      </p>
    ),
  },
];

const label = "text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground";

export default function About() {
  usePageMeta({
    title: "About | Aidea Foundation",
    description:
      "Aidea Foundation teaches science, technology, engineering, art and math to kids with autism, ADHD and other special needs. 501(c)(3) public charity in San Diego, EIN 99-2695282.",
    path: "/about",
  });

  return (
    <>
      <header className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 14px)",
          }}
        />
        <Reveal className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
          <h1 className="text-4xl font-semibold leading-[1.08] md:text-6xl">
            About Aidea Foundation
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 md:text-xl">
            We teach kids science, technology, engineering, art and math. Our office is in San
            Diego, and our programs are planned around kids who learn differently.
          </p>
        </Reveal>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        {sections.map((s) => (
          <section
            key={s.title}
            className="border-b border-foreground/10 py-10 last:border-b-0 md:py-12"
          >
            <Reveal className="grid gap-4 md:grid-cols-[2fr_3fr] md:gap-16">
              <h2 className="text-2xl font-semibold md:text-3xl">{s.title}</h2>
              <div className="space-y-4 text-lg leading-relaxed text-foreground/80">{s.body}</div>
            </Reveal>
          </section>
        ))}
      </div>

      {/* Registration and records, with the details set out as a certificate. */}
      <section className="border-y border-foreground/10 bg-paper py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[3fr_2fr] md:gap-16">
          <Reveal>
            <h2 className="text-2xl font-semibold md:text-3xl">Nonprofit status</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/80">
              <p>
                Aidea Foundation is a 501(c)(3) public charity. Donations are tax-deductible to the
                extent allowed by law.
              </p>
              <p>
                Our listing is on{" "}
                <a href={IRS_SEARCH} target="_blank" rel="noopener noreferrer" className={link}>
                  IRS.gov
                </a>{" "}
                under EIN {EIN}. For a copy of our IRS determination letter or annual returns,{" "}
                <a href={RECORDS_REQUEST} className={link}>
                  send us an email
                </a>
                .
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="border border-brass-light/50 bg-white p-2 text-primary shadow-lg">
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
      </section>

      <section className="bg-brass text-white">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Questions?</h2>
            <p className="mt-3 leading-relaxed text-white/90">
              Email{" "}
              <a href="mailto:connect@aideafoundation.org" className="underline underline-offset-4">
                connect@aideafoundation.org
              </a>{" "}
              or call{" "}
              <a href="tel:+18588332993" className="underline underline-offset-4">
                858-833-2993
              </a>
              .
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center border border-white/60 px-8 text-xs font-semibold uppercase tracking-[0.15em] transition-colors hover:border-white hover:bg-white/10"
            >
              Contact us
            </Link>
            <Link
              href="/donate"
              className="inline-flex h-12 items-center justify-center bg-primary px-8 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-primary"
            >
              Donate
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
