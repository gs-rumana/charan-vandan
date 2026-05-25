import { VerticalTicker } from "../ui/vertical-ticker";
import { Button } from "../ui/button";

const Hero = () => {
  return (
    <section className="hero-section flex flex-col items-center justify-end">
      <div className="mb-10 text-center">
        <VerticalTicker />
        <div className="flex items-center justify-center gap-4">
          <Button size="lg" className="px-10">
            Donate
          </Button>
          <Button variant="outline" size="lg" className="px-10 text-white">
            Campaigns
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
