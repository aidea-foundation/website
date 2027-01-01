import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import DonateBand from "@/components/sections/donate-band";
import GiftExamples from "@/components/sections/gift-examples";
import { usePageMeta } from "@/lib/use-page-meta";

// Events the Foundation runs or sponsors. Each one gets its own page under
// /events/..., which needs a route in App.tsx, a redirect in netlify.toml and a
// line in public/sitemap.xml, like any other page.
//
// Only list events the Foundation has confirmed. No dates are shown because
// none have been supplied; add them here when they are.
const currentEvents = [
  {
    href: "/events/neurodivergent-art-show",
    kind: "Art show",
    title: "Neurodivergent Art Show",
    text: [
      "An art show where neurodivergent artists, including people with autism, ADHD or Down syndrome, put their work in front of the public. First-timers are just as welcome as kids who draw every day.",
      "Families can send in artwork online, by mail or by dropping it off. No art experience is needed: if your child has never tried, this is a good time to start.",
    ],
  },
];

export default function Events() {
  usePageMeta({
    title: "Events | Aidea Foundation",
    description:
      "Events sponsored by Aidea Foundation, a San Diego 501(c)(3) public charity, including the current Neurodivergent Art Show.",
    path: "/events",
  });

  return (
    <>
      <PageHeader title="Events">
        Our events give students a real audience. They learn, build and create, then share what
        they've made with families, teachers and neighbors. Showcasing student work is one of
        the seven parts of our mission, and these events are where it happens.
      </PageHeader>

      <section aria-labelledby="current-heading" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <h2 id="current-heading" className="text-3xl font-semibold md:text-5xl">
              Current
            </h2>
            <span className="rule mt-6" />
          </Reveal>

          <div className="mt-12 grid gap-8">
            {currentEvents.map((e, i) => (
              <Reveal key={e.href} delay={i * 0.1}>
                <article className="grid gap-8 border border-foreground/10 bg-paper p-8 shadow-sm md:grid-cols-[3fr_2fr] md:items-end md:p-12">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
                      {e.kind}
                    </p>
                    <h3 className="mt-4 font-serif text-4xl font-semibold leading-tight text-primary md:text-5xl">
                      {e.title}
                    </h3>
                    <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-foreground/80">
                      {e.text.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-4 md:items-end md:justify-self-end">
                    <Link
                      href={e.href}
                      className="group inline-flex h-14 items-center gap-3 bg-primary px-8 text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-brass"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                    <Link
                      href="/donate"
                      className="text-sm font-semibold text-brass underline-offset-4 hover:underline"
                    >
                      Support this event
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Daniel (Dec 2026): events won't all be art shows. No other event
              has been confirmed, so none is named here. */}
          <Reveal className="mt-20 grid gap-6 md:grid-cols-[2fr_3fr] md:gap-16">
            <h2 className="text-3xl font-semibold md:text-4xl">More to come</h2>
            <div className="space-y-4 text-lg leading-relaxed text-foreground/80">
              <p>
                Art shows are only the start. Future events will reach into science,
                technology, engineering and math too, and each one will appear here as soon as
                it's confirmed.
              </p>
              <p>
                Want to hear first?{" "}
                <Link
                  href="/stay-in-the-loop"
                  className="font-semibold text-brass underline-offset-4 hover:underline"
                >
                  Join our mailing list
                </Link>{" "}
                or{" "}
                <Link href="/contact" className="font-semibold text-brass underline-offset-4 hover:underline">
                  get in touch
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <GiftExamples
        title="The next event starts with you"
        intro="Without gifts, there are fewer events like this and fewer students standing next to their own work. Here is what yours could help pay for."
      />

      <DonateBand title="Help make the next event happen">
        Gifts help fund events like the Neurodivergent Art Show, where students share what
        they've made, and the new events still to come.
      </DonateBand>
    </>
  );
}
