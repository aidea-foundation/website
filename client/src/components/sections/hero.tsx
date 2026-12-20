import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: 'url("/images/hero-image.jpg")' }}
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <p className="text-base font-semibold uppercase tracking-[0.2em] text-primary md:text-lg">
            A San Diego <span className="normal-case">501(c)(3)</span> public charity
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-primary md:text-6xl">
            Empowering children through STEAM
          </h1>
          <span className="mt-8 block h-px w-16 bg-brass" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Aidea Foundation is a San Diego nonprofit that brings hands-on science, technology,
            engineering, art and math to children across our community, with a special focus
            on kids who are often left out.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-foreground/70">
            Our work spans hands-on STEAM learning, therapeutic activities, support for the
            educators who teach these children, and public showcases of their work.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="px-8">
              <Link href="/our-work">See Our Work</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary bg-white/70 px-8 text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link href="/art-show">See Student Art</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
