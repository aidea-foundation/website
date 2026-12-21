import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Home from "@/pages/home";
import About from "@/pages/about";
import OurWork from "@/pages/our-work";
import ArtShow from "@/pages/art-show";
import Contact from "@/pages/contact";
import Donate from "@/pages/donate";
import StayInTheLoop from "@/pages/stay-in-the-loop";
import NotFound from "@/pages/not-found";

// Every route here also needs a redirect in netlify.toml and a line in
// client/public/sitemap.xml, or a refresh on that page 404s.

/** Start each new page at the top, as a normal website would. */
function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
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
            <Route path="/our-work" component={OurWork} />
            <Route path="/art-show" component={ArtShow} />
            <Route path="/contact" component={Contact} />
            <Route path="/donate" component={Donate} />
            <Route path="/stay-in-the-loop" component={StayInTheLoop} />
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
