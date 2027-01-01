import { Link } from "wouter";
import Reveal from "@/components/layout/reveal";
import { giftExamples } from "@/content/site";

/** What a gift could make possible: the Foundation's example amounts, as three cards. */
export default function GiftExamples({
  title = "What your gift could make possible",
  intro,
}: {
  title?: string;
  intro?: string;
}) {
  return (
    <section aria-labelledby="gift-examples-heading" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <h2 id="gift-examples-heading" className="text-3xl font-semibold md:text-4xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">{intro}</p>
          )}
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {giftExamples.map((g, i) => (
            <Reveal key={g.amount} delay={i * 0.08}>
              <Link
                href="/donate"
                className="group flex h-full flex-col border border-foreground/10 bg-paper p-8 transition-colors hover:border-brass"
              >
                <span className="font-serif text-5xl font-semibold text-primary">
                  ${g.amount}
                </span>
                <span className="mt-4 text-lg leading-relaxed text-foreground/80">{g.text}</span>
                <span className="mt-auto pt-6 text-sm font-semibold uppercase tracking-[0.12em] text-brass group-hover:underline">
                  Give ${g.amount}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
