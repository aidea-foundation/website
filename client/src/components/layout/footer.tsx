import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Aidea Foundation</h3>
            <p className="text-sm opacity-90">
              Empowering communities through education and innovation.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/programs">Our Programs</Link></li>
              <li><Link href="/news">News & Updates</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>connect@aideafoundation.org</li>
              <li>858-833-2993</li>
              <li>858-997-6669</li>
              <li>5965 Village Way</li>
              <li>STE 204</li>
              <li>San Diego, CA 92130</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Support Our Mission</h4>
            <p className="text-sm opacity-90">
              Your contribution helps us create lasting impact in our community.
            </p>
            <Button variant="secondary" className="w-full">
              Make a Donation
            </Button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-70">
          <p>&copy; {new Date().getFullYear()} Aidea Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}