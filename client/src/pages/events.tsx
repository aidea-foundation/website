import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/layout/page-header";
import Reveal from "@/components/layout/reveal";
import { usePageMeta } from "@/lib/use-page-meta";

// Events the Foundation runs or sponsors. Each one gets its own page under
// /events/..., which needs a route in App.tsx, a redirect in netlify.toml and a
// line in public/sitemap.xml, like any other page.
//
// Only list events the Foundation has confirmed. No dates are shown because
// none have been supplied; add them here when they are.
const currentEvents = [
  {
    href: "/events/autism-art-show",
    kind: "Art show",
    title: "Autism Art Show",
    text: "A show of work by artists with autism and other disabilities, open to anyone with a disability, including people who have never made art before.",
  },
];

export default function Events() {
  usePageMeta({
    title: "Events | Aidea Foundation",
    description:
      "Events sponsored by Aidea Foundation, a San Diego 501(c)(3) public charity, including the current Autism Art Show.",
    path: "/events",
  });

  return (
    <>
      <PageHeader eyebrow="Events" title="Events">
        The Foundation sponsors events where students learn, make things and show what they've
        made to the public.
      </PageHeader>

      <section aria-labelledby="current-heading" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Now</p>
            <h2 id="current-heading" className="mt-4 text-3xl font-semibold md:text-5xl">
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
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">{e.text}</p>
                  </div>
                  <div className="md:justify-self-end">
                    <Link
                      href={e.href}
                      className="group inline-flex h-14 items-center gap-3 bg-primary px-8 text-sm font-semibold uppercase tracking-[0.15em] text-primary-foreground transition-colors hover:bg-brass"
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 border-t border-foreground/10 pt-8">
            <p className="text-lg text-muted-foreground">
              Want to hear about future events?{" "}
              <Link href="/contact" className="font-semibold text-brass underline-offset-4 hover:underline">
                Get in touch
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
