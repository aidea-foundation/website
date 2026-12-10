import { Button } from "@/components/ui/button";

function scrollToSection(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{ backgroundImage: 'url("/images/hero-image.jpg")' }}
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            A San Diego <span className="normal-case">501(c)(3)</span> public charity
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-primary md:text-6xl">
            Advancing STEAM education for learners of every ability
          </h1>
          <span className="mt-8 block h-px w-16 bg-brass" />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/80">
            Aidea Foundation supports education in science, technology, engineering, the
            arts and mathematics, with particular attention to learners with diverse needs
            and to cultural heritage expressed through the arts and technology.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              
              className="px-8"
              onClick={() => scrollToSection("#programs")}
            >
              Our Programs
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary bg-white/70 px-8 text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => scrollToSection("#contact")}
            >
              Contact the Foundation
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
