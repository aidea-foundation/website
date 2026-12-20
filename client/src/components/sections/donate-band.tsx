import { Link } from "wouter";
import Reveal from "@/components/layout/reveal";

/** The donation call to action that closes most pages. */
export default function DonateBand({
  title = "Support the Foundation",
  children,
}: {
  title?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-y border-brass/30 bg-paper">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {children ??
              "Your gift helps bring STEAM learning to children with special needs and gives them a stage to show what they can do."}{" "}
            Donations are tax-deductible to the extent allowed by law.
          </p>
        </div>
        <Link
          href="/donate"
          className="inline-flex h-12 shrink-0 items-center bg-sun px-8 text-xs font-semibold uppercase tracking-[0.15em] text-primary transition-colors hover:bg-primary hover:text-white"
        >
          Make a donation
        </Link>
      </Reveal>
    </section>
  );
}
