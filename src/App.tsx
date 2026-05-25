import { Navbar } from "./components/landing/navbar";
import Marquee from "./components/ui/marquee";
import Hero from "./components/landing/hero";
import About from "./components/landing/about";
import Campaigns from "./components/landing/campaigns";
import DonationProcess from "./components/landing/donation-process";
import { Testimonial } from "./components/landing/testimonials";
import Contact from "./components/landing/contact";
import Footer from "./components/landing/footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Marquee
        items={[
          "🙏 10,000+ Donors",
          "₹50L+ Raised",
          "200+ Campaigns",
          "100% Verified NGOs",
          "80G Tax Benefit",
          "Trusted Since 2016",
          "Serving Across India",
        ]}
      />
      <About />
      <Campaigns />
      <DonationProcess />
      <Testimonial />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
