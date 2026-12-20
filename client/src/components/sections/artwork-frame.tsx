import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Artwork } from "@/content/student-work";

/**
 * One piece of student artwork, hung like it would be at a show: a dark
 * frame, a white mat, a soft picture light above and a placard below.
 * Frames hang a fraction off level and straighten when you point at them.
 */
export default function ArtworkFrame({
  artwork,
  tilt = 0,
  dark = false,
  className,
  delay = 0,
  sizes,
  bare = false,
}: {
  artwork: Artwork;
  /** Degrees off level, e.g. -1.2. */
  tilt?: number;
  /** On a dark wall: the picture light glows and the placard is lighter. */
  dark?: boolean;
  className?: string;
  delay?: number;
  sizes?: string;
  /** Leave out the placard and quote, e.g. when frames overlap in a collage. */
  bare?: boolean;
}) {
  const credit = [artwork.artist, artwork.age ? `age ${artwork.age}` : null]
    .filter(Boolean)
    .join(", ");

  return (
    <motion.figure
      className={cn("group relative flex flex-col items-center", className)}
      initial={{ opacity: 0, y: 28, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ rotate: 0, y: -6 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
    >
      {/* Picture light: a warm pool of light on the wall above the frame. */}
      {dark && (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 left-1/2 h-[80%] w-[170%] -translate-x-1/2 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, hsla(40, 90%, 72%, 0.2), transparent 100%)",
          }}
        />
      )}

      <div
        className={cn(
          "relative w-full border-[10px] border-[#1d1a17] bg-white p-[9%] transition-shadow duration-500",
          dark
            ? "shadow-[0_24px_50px_-12px_rgba(0,0,0,0.8)] group-hover:shadow-[0_34px_70px_-12px_rgba(0,0,0,0.9)]"
            : "shadow-[0_18px_40px_-14px_rgba(20,30,50,0.45)] group-hover:shadow-[0_28px_55px_-14px_rgba(20,30,50,0.55)]",
        )}
      >
        {/* A thin bevel where the mat meets the artwork. */}
        <div className="overflow-hidden shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.25)]">
          <img
            src={artwork.image}
            alt={artwork.alt}
            loading="lazy"
            decoding="async"
            sizes={sizes}
            className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {!bare && (
      <figcaption
        className={cn(
          "mt-5 px-3 py-2 text-center shadow-sm",
          dark ? "bg-[#f4efe6] text-[#2a2520]" : "border border-foreground/10 bg-white",
        )}
      >
        <span className="block font-serif text-sm italic leading-tight">{artwork.title}</span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8a6a3a]">
          {credit || "Student artist"}
        </span>
      </figcaption>
      )}

      {!bare && artwork.quote && (
        <blockquote
          className={cn(
            "mt-4 max-w-[16rem] text-center font-serif text-sm italic leading-snug",
            dark ? "text-white/80" : "text-foreground/70",
          )}
        >
          “{artwork.quote}”
        </blockquote>
      )}
    </motion.figure>
  );
}
