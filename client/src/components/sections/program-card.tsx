import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProgramCardProps {
  title: string;
  description: string;
  image: string;
}

export default function ProgramCard({
  title,
  description,
  image,
}: ProgramCardProps) {
  return (
    <Card className="overflow-hidden">
      <div
        className="h-48 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
      />
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">{description}</p>
        <Button variant="outline" className="w-full">
          Learn More
        </Button>
      </CardContent>
    </Card>
  );
}
