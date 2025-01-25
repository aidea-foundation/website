import ProgramCard from "@/components/sections/program-card";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Download } from "lucide-react";

export default function Programs() {
  const programs = [
    {
      title: "Early Education Initiative",
      description:
        "Supporting early childhood development through innovative learning programs and resources for families with young children.",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
    },
    {
      title: "STEM Excellence",
      description:
        "Preparing students for future careers in science and technology through hands-on learning experiences and mentorship.",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
    },
    {
      title: "Community Learning",
      description:
        "Bringing educational opportunities to all community members through workshops, classes, and cultural programs.",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18",
    },
    {
      title: "Digital Literacy",
      description:
        "Empowering individuals with essential digital skills for today's technology-driven world.",
      image: "https://images.unsplash.com/photo-1610500796385-3ffc1ae2f046",
    },
  ];

  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Our Programs</h1>
        <p className="text-xl text-muted-foreground">
          Discover our comprehensive range of educational programs designed to
          support learners at every stage of their journey.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        {programs.map((program, index) => (
          <ProgramCard key={index} {...program} />
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Card>
          <CardHeader>
            <CardTitle>Program Resources</CardTitle>
            <CardDescription>
              Download our program guides and materials
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>2024 Program Guide</span>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span>Application Form</span>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span>Scholarship Information</span>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Get Involved</CardTitle>
            <CardDescription>
              Ways to participate in our programs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Volunteer</h3>
              <p className="text-sm text-muted-foreground">
                Share your skills and experience by volunteering in our programs.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Partner</h3>
              <p className="text-sm text-muted-foreground">
                Collaborate with us to expand educational opportunities in your
                community.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Donate</h3>
              <p className="text-sm text-muted-foreground">
                Support our programs through financial contributions or in-kind
                donations.
              </p>
            </div>
            <Button className="w-full">Contact Us to Learn More</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
