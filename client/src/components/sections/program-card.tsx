import { cn } from "@/lib/utils";

interface ProgramCardProps {
  title: string;
  description: string;
  /** A second paragraph shown under the description. */
  details?: string;
  image: string;
  /** Describes the photo for screen readers and search engines. Leave out if unsure what it shows. */
  imageAlt?: string;
  /** Put the photo on the right instead of the left (used to alternate rows). */
  reverse?: boolean;
}

export default function ProgramCard({
  title,
  description,
  details,
  image,
  imageAlt,
  reverse,
}: ProgramCardProps) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div className={cn("relative", reverse && "md:order-2")}>
        {/* Offset brass frame behind the photo. */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 hidden border border-brass/50 md:block",
            reverse ? "-translate-x-4 translate-y-4" : "translate-x-4 translate-y-4",
          )}
        />
        <div
          className="relative aspect-[4/3] w-full bg-paper bg-cover bg-center shadow-md"
          style={{ backgroundImage: `url(${image})` }}
          {...(imageAlt ? { role: "img", "aria-label": imageAlt } : { "aria-hidden": true })}
        />
      </div>
      <div>
        <h3 className="text-2xl font-semibold md:text-3xl">{title}</h3>
        <span className="rule mt-4" />
        <p className="mt-5 text-lg leading-relaxed text-foreground/80">{description}</p>
        {details && <p className="mt-4 leading-relaxed text-muted-foreground">{details}</p>}
      </div>
    </article>
  );
}
