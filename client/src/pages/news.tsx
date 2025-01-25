import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function News() {
  const newsItems = [
    {
      title: "Summer Learning Program Launches",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1577896851231-70ef18881754",
      excerpt:
        "Join us for an exciting summer of learning and discovery with our new educational programs.",
    },
    {
      title: "New Partnership Announcement",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1570616969692-54d6ba3d0397",
      excerpt:
        "Aidea Foundation partners with local tech companies to expand STEM education opportunities.",
    },
    {
      title: "Community Impact Report Released",
      date: "March 5, 2024",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
      excerpt:
        "Our latest impact report shows significant progress in educational outcomes across the community.",
    },
    {
      title: "Volunteer Recognition Event",
      date: "February 28, 2024",
      image: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0",
      excerpt:
        "Celebrating our dedicated volunteers who make our programs possible.",
    },
  ];

  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">News & Updates</h1>
        <p className="text-xl text-muted-foreground">
          Stay informed about our latest initiatives, events, and success stories.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {newsItems.map((item, index) => (
          <Card key={index} className="overflow-hidden">
            <div
              className="h-48 w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <CardHeader>
              <div className="text-sm text-muted-foreground mb-2">
                {item.date}
              </div>
              <CardTitle className="text-xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{item.excerpt}</p>
              <Button variant="outline" className="w-full">
                Read More
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button variant="outline" size="lg">
          Load More News
        </Button>
      </div>

      <Card className="mt-16">
        <CardContent className="pt-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Stay Connected</h2>
            <p className="text-muted-foreground mb-6">
              Subscribe to our newsletter to receive regular updates about our
              programs and impact.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
