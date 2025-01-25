import Hero from "@/components/sections/hero";
import Mission from "@/components/sections/mission";
import ProgramCard from "@/components/sections/program-card";

export default function Home() {
  const featuredPrograms = [
    {
      title: "Early Education Initiative",
      description: "Supporting early childhood development through innovative learning programs.",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
    },
    {
      title: "STEM Excellence",
      description: "Preparing students for future careers in science and technology.",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
    },
    {
      title: "Community Learning",
      description: "Bringing educational opportunities to all community members.",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
    },
  ];

  return (
    <div>
      <Hero />
      <Mission />
      <section className="py-16 container">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Programs</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredPrograms.map((program, index) => (
            <ProgramCard key={index} {...program} />
          ))}
        </div>
      </section>
    </div>
  );
}
