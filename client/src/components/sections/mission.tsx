import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Heart, Palette, Lightbulb, Globe } from "lucide-react";

export default function Mission() {
  const values = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Inclusive Education",
      description:
        "Tailored STEAM programs embracing children with diverse learning needs, including Autism and ADHD.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Therapeutic Learning",
      description:
        "Using STEAM as a therapeutic tool to support emotional and intellectual growth.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Cultural Integration",
      description:
        "Preserving and celebrating global cultures through innovative STEAM education.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Equal Access",
      description:
        "Breaking barriers for underrepresented groups in STEAM fields.",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Creative Expression",
      description:
        "Providing platforms for students to showcase their STEAM projects and innovations.",
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Professional Growth",
      description:
        "Investing in educator development to inspire the next generation of innovators.",
    },
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground">
            We're dedicated to making STEAM education accessible to all, creating an inclusive
            environment that celebrates diversity, creativity, and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card key={index}>
              <CardContent className="pt-6 text-center">
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-full text-primary">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}