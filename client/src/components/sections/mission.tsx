import { Card, CardContent } from "@/components/ui/card";
import { Heart, BookOpen, Users } from "lucide-react";

export default function Mission() {
  const values = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Community Impact",
      description:
        "Creating lasting positive change in our communities through education.",
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Quality Education",
      description:
        "Providing access to innovative and effective educational programs.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Inclusivity",
      description:
        "Ensuring education is accessible to all members of our community.",
    },
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground">
            We believe in the transformative power of education to create
            opportunities and strengthen communities.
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
