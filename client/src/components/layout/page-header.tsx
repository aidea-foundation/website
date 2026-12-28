import Reveal from "@/components/layout/reveal";
import { cn } from "@/lib/utils";

/** The title band at the top of every page except Home. */
export default function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-brass/20 bg-paper">
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
        style={{ backgroundImage: 'url("/images/hero-image.jpg")' }}
      />
      <Reveal className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1
          className={cn(
            "max-w-4xl text-4xl font-semibold leading-[1.1] text-primary md:text-6xl",
            eyebrow && "mt-5",
          )}
        >
          {title}
        </h1>
        <span className="rule mt-8" />
        {children && (
          <div className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">{children}</div>
        )}
      </Reveal>
    </header>
  );
}
