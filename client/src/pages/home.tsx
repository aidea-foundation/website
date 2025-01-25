import Hero from "@/components/sections/hero";
import Mission from "@/components/sections/mission";
import ProgramCard from "@/components/sections/program-card";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/sections/contact-form";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const programs = [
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

  const newsItems = [
    {
      title: "Summer Learning Program Launches",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
      excerpt: "Join us for an exciting summer of learning and discovery.",
    },
    {
      title: "New Partnership Announcement",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
      excerpt: "Expanding STEM education opportunities through local partnerships.",
    },
  ];

  return (
    <div className="w-full">
      <section id="home">
        <Hero />
      </section>

      <section id="about" className="py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto mb-16 text-center">
            <h1 className="text-4xl font-bold mb-6">About Aidea Foundation</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Since 2015, we've been dedicated to transforming lives through education
              and empowering communities to build a brighter future.
            </p>
          </div>
          <Mission />
          <div className="mt-16 grid md:grid-cols-3 gap-8">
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
      </section>

      <section id="programs" className="py-16 bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Programs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <ProgramCard key={index} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Latest News</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {newsItems.map((item, index) => (
              <Card key={index} className="overflow-hidden">
                <div
                  className="h-48 w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <CardContent className="p-6">
                  <div className="text-sm text-muted-foreground mb-2">
                    {item.date}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground mb-4">{item.excerpt}</p>
                  <Button variant="outline" className="w-full">
                    Read More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
            <p className="text-muted-foreground">
              We'd love to hear from you. Please get in touch with any questions about
              our programs or how you can get involved.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Email</h3>
                      <p className="text-muted-foreground">info@aideafoundation.org</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Phone</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <h3 className="font-semibold">Address</h3>
                      <p className="text-muted-foreground">
                        123 Education Street<br />
                        Suite 100<br />
                        City, State 12345
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardContent className="pt-6">
                <ContactForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}