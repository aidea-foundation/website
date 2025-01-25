import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const team = [
    {
      name: "Sarah Johnson",
      role: "Executive Director",
      image: "https://images.unsplash.com/photo-1573496129783-779a090a72f2",
    },
    {
      name: "Michael Chen",
      role: "Program Director",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
    },
    {
      name: "Lisa Rodriguez",
      role: "Community Outreach",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
    },
  ];

  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto mb-16 text-center">
        <h1 className="text-4xl font-bold mb-6">About Aidea Foundation</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Since 2015, we've been dedicated to transforming lives through education
          and empowering communities to build a brighter future.
        </p>
        <div className="aspect-video relative overflow-hidden rounded-lg">
          <img
            src="https://images.unsplash.com/photo-1519452575417-564c1401ecc0"
            alt="Community gathering"
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-muted-foreground mb-6">
            We envision a world where quality education is accessible to all,
            fostering innovation, critical thinking, and lifelong learning in our
            communities.
          </p>
          <ul className="space-y-4 text-muted-foreground">
            <li>• Promoting educational excellence and innovation</li>
            <li>• Building strong community partnerships</li>
            <li>• Supporting lifelong learning initiatives</li>
            <li>• Fostering diversity and inclusion</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Impact</h2>
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">5,000+</div>
                <div className="text-sm text-muted-foreground">
                  Students Supported
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">20+</div>
                <div className="text-sm text-muted-foreground">
                  Partner Schools
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">100+</div>
                <div className="text-sm text-muted-foreground">
                  Community Events
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">$2M+</div>
                <div className="text-sm text-muted-foreground">
                  Grants Awarded
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Team</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Meet the dedicated professionals working to make our vision a reality.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {team.map((member, index) => (
          <Card key={index}>
            <div className="aspect-square relative overflow-hidden">
              <img
                src={member.image}
                alt={member.name}
                className="object-cover w-full h-full"
              />
            </div>
            <CardContent className="pt-6 text-center">
              <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
              <p className="text-muted-foreground">{member.role}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
