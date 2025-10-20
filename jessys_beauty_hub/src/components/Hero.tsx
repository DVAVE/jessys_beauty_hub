import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-beauty.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-subtle py-16 md:py-24">
      <div className="container px-4">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Your Glow, <span className="bg-gradient-hero bg-clip-text text-transparent">Delivered</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Bringing the best in skincare and cosmetics right to your doorstep in Zimbabwe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl">
                Shop Now
              </Button>
              <Button variant="outline" size="xl">
                View Collection
              </Button>
            </div>
          </div>
          
          <div className="relative animate-scale-in">
            <img
              src={heroImage}
              alt="Premium beauty products showcasing diverse skincare and cosmetics"
              className="rounded-2xl shadow-[var(--shadow-soft)] w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
