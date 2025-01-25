import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1519452575417-564c1401ecc0")',
        }}
      />
      <div className="relative container py-20 md:py-32">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Empowering Through Education
          </h1>
          <p className="text-xl text-muted-foreground">
            Building stronger communities through innovative educational programs
            and lifelong learning opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg">Learn More</Button>
            <Button size="lg" variant="outline">
              Get Involved
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
