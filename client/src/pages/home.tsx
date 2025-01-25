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
      title: "STEAM for All",
      description:
        "Accessible STEAM education programs designed for learners of all abilities and backgrounds.",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
    },
    {
      title: "Therapeutic Arts & Tech",
      description:
        "Combining STEAM education with therapeutic approaches to support emotional and creative development.",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
    },
    {
      title: "Cultural STEAM Lab",
      description:
        "Exploring global cultures through innovative STEAM projects and technology.",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
    },
    {
      title: "Special Needs STEAM",
      description:
        "Tailored programs for children with Autism, ADHD, and diverse learning needs.",
      image: "https://images.unsplash.com/photo-1610500796385-3ffc1ae2f046",
    },
  ];

  const impactStats = [
    {
      value: "1000+",
      label: "Students Supported",
    },
    {
      value: "15+",
      label: "STEAM Programs",
    },
    {
      value: "50+",
      label: "Community Partners",
    },
    {
      value: "100%",
      label: "Inclusive Access",
    },
  ];

  const newsItems = [
    {
      title: "New STEAM Lab Launch",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
      excerpt: "Expanding our facilities to provide cutting-edge STEAM education resources.",
    },
    {
      title: "Inclusive Education Initiative",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
      excerpt: "New programs designed to support learners with diverse needs.",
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
              We're dedicated to making STEAM education accessible to all, with a special
              focus on supporting children with diverse learning needs and preserving
              cultural heritage through technology and arts.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mb-16">
            {impactStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Mission />
        </div>
      </section>

      <section id="programs" className="py-16 bg-muted/30">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">Our Programs</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Discover our innovative STEAM programs designed to support all learners
            in their educational journey.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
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
              Want to learn more about our STEAM programs or get involved? 
              We'd love to hear from you.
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