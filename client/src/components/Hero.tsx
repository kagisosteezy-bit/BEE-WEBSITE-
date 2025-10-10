import { Button } from "@/components/ui/button";
import { Zap, ChevronDown } from "lucide-react";
import heroImage from "@assets/chart-image_1760100189197.png";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `linear-gradient(hsl(45 100% 50% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(45 100% 50% / 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Animated Scanline */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-32 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-scan" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm animate-pulse-glow">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">100% Automated Trading</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-orbitron font-bold text-5xl md:text-7xl lg:text-8xl leading-tight">
            <span className="bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent" 
                  style={{ textShadow: '0 0 40px rgba(234, 179, 8, 0.3)' }}>
              BUMBLEBEE
            </span>
            <br />
            <span className="text-primary" style={{ textShadow: '0 0 30px rgba(234, 179, 8, 0.4)' }}>
              CeeS
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Advanced AI-Powered Trading Robot for Mobile & Laptop
            <br />
            <span className="text-primary/80">Trade Smarter. Earn Faster. Live Better.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 font-semibold"
              onClick={() => scrollToSection('pricing')}
              data-testid="button-get-started"
            >
              Get Started Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6 font-semibold backdrop-blur-md bg-background/10"
              onClick={() => scrollToSection('features')}
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-primary/60" />
        </div>
      </div>
    </section>
  );
}
