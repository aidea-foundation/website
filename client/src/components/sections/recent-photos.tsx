import { useRef } from "react";
import { motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/layout/reveal";
import { recentPhotos } from "@/content/recent-photos";

/**
 * A compact strip of recent photos. Scrolls sideways when there are more than
 * fit; the arrows appear once there are more than three.
 */
export default function RecentPhotos() {
  const track = useRef<HTMLUListElement>(null);
  const photos = recentPhotos.slice(0, 8);
  if (photos.length === 0) return null;

  function scrollBy(dir: 1 | -1) {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section aria-labelledby="recent-heading" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Recent Photos</p>
            <h2 id="recent-heading" className="mt-4 text-3xl font-semibold md:text-4xl">
              The work, as it happens
            </h2>
            <span className="rule mt-6" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A selection of recent moments from our programs and events, and of the work our
              students have created and shared with the community.
            </p>
          </div>
          {photos.length > 3 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Previous photos"
                className="inline-flex h-11 w-11 items-center justify-center border border-foreground/15 text-primary transition-colors hover:border-brass hover:bg-brass hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Next photos"
                className="inline-flex h-11 w-11 items-center justify-center border border-foreground/15 text-primary transition-colors hover:border-brass hover:bg-brass hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </Reveal>

        <ul
          ref={track}
          className="-mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:thin] md:mx-0 md:px-0"
        >
          {photos.map((p, i) => (
            <motion.li
              key={p.image}
              className="w-[75%] shrink-0 snap-start sm:w-[45%] md:w-[calc((100%-2.5rem)/3)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: Math.min(i, 3) * 0.1 }}
            >
              <figure className="group">
                <div className="overflow-hidden bg-paper">
                  <img
                    src={p.image}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-4 border-l-2 border-brass pl-3">
                  <span className="block text-sm leading-snug text-foreground/80">{p.caption}</span>
                  {p.date && (
                    <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      {p.date}
                    </span>
                  )}
                </figcaption>
              </figure>
            </motion.li>
          ))}

          {/* Until there are three photos, the last slot invites families to send one. */}
          {photos.length < 3 && (
            <li className="w-[75%] shrink-0 snap-start sm:w-[45%] md:w-[calc((100%-2.5rem)/3)]">
              <a
                href="mailto:connect@aideafoundation.org?subject=A%20photo%20for%20the%20website"
                className="group flex aspect-[4/5] w-full flex-col items-center justify-center border border-dashed border-brass/50 bg-paper p-8 text-center transition-colors hover:border-brass hover:bg-white"
              >
                <Camera className="h-8 w-8 text-brass" aria-hidden />
                <span className="mt-5 font-serif text-xl text-primary">More photos to come</span>
                <span className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Were you at one of our events? We'd be glad to see your photos at
                  connect@aideafoundation.org.
                </span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
