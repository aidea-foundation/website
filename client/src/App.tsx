import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Redirect, Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import About from "@/pages/about";
import StayInTheLoop from "@/pages/stay-in-the-loop";
import OurWork from "@/pages/our-work";
import Events from "@/pages/events";
import NeurodivergentArtShow from "@/pages/neurodivergent-art-show";
import Contact from "@/pages/contact";
import Donate from "@/pages/donate";
import Submit from "@/pages/submit";
import NotFound from "@/pages/not-found";

// Every route here also needs a redirect in netlify.toml and a line in
// client/public/sitemap.xml, or a refresh on that page 404s.

/** Start each new page at the top, as a normal website would. */
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    // "instant": the site sets scroll-behavior: smooth, which would otherwise
    // animate the jump and can leave a new page part-way down.
    if (!window.location.hash)
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);
  return null;
}

function App() {
  return (
    // Visitors who ask their device for reduced motion get no animation.
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/stay-in-the-loop" component={StayInTheLoop} />
            <Route path="/our-work" component={OurWork} />
            <Route path="/events" component={Events} />
            <Route path="/events/neurodivergent-art-show" component={NeurodivergentArtShow} />
            {/* Old addresses of the art show page (netlify.toml also redirects it). */}
            <Route path="/art-show">
              <Redirect to="/events/neurodivergent-art-show" replace />
            </Route>
            <Route path="/events/autism-art-show">
              <Redirect to="/events/neurodivergent-art-show" replace />
            </Route>
            <Route path="/contact" component={Contact} />
            <Route path="/donate" component={Donate} />
            <Route path="/submit" component={Submit} />
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
      </div>
      <Toaster />
    </MotionConfig>
  );
}

export default App;
