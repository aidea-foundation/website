import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-30"
        style={{
          backgroundImage: 'url("/images/hero-image.jpg")',
        }}
      />
      <div className="relative container py-24 md:py-36">
        <div className="max-w-2xl space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Empowering Through STEAM Education
          </h1>
          <p className="text-xl text-muted-foreground">
            Creating an inclusive learning environment where every child can explore, 
            create, and excel in Science, Technology, Engineering, Arts, and Mathematics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="text-lg"
              onClick={() => scrollToSection("#programs")}
            >
              Explore Programs
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg"
              onClick={() => scrollToSection("#contact")}
            >
              Support Our Mission
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}