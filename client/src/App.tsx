import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Route, Switch } from "wouter";
import Home from "@/pages/home";
import Donate from "@/pages/donate";
import StayInTheLoop from "@/pages/stay-in-the-loop";
import NotFound from "@/pages/not-found";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/donate" component={Donate} />
            <Route path="/stay-in-the-loop" component={StayInTheLoop} />
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
      </div>
      <Toaster />
    </>
  );
}

export default App;