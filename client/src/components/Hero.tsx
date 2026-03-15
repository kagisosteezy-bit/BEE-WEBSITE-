import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@assets/chart-image_1760100189197.png";

export default function Hero() {
  const particles = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${(i * 7.3 + 3) % 100}%`,
      top: `${(i * 6.7 + 5) % 100}%`,
      duration: `${3 + (i % 4)}s`,
      delay: `${(i % 3) * 0.7}s`,
    })), []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
      </div>

      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute border border-primary/30"
              style={{
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                right: `-${50 + i * 25}px`,
                top: `${i * 40}px`,
                transform: 'rotate(45deg)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: p.left,
              top: p.top,
              animation: `float ${p.duration} ease-in-out infinite ${p.delay}`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-4xl">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-gradient-to-r from-primary/20 to-yellow-500/20 border border-primary/40 backdrop-blur-sm mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary tracking-wide">AI-POWERED PRECISION TRADING</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-aggressive text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-none mb-6 tracking-wider">
            <span className="block text-foreground mb-2">BUMBLEBEE</span>
            <span className="block bg-gradient-to-r from-yellow-300 via-primary to-yellow-400 bg-clip-text text-transparent">
              CeeS
            </span>
          </h1>

          {/* Subtitle with Border */}
          <div className="border-l-4 border-primary pl-6 mb-10">
            <p className="text-2xl md:text-3xl font-heading font-medium text-foreground/90 mb-2">
              Next-Gen Automated Trading
            </p>
            <p className="text-lg text-muted-foreground">
              Harness the power of AI to dominate the markets 24/7 with our cutting-edge Mobile Vps Bot and desktop trading bots
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 items-center mb-12">
            <Button 
              size="lg" 
              className="text-lg px-10 py-7 font-bold group"
              onClick={() => scrollToSection('pricing')}
              data-testid="button-get-started"
            >
              Start Now
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-10 py-7 font-bold backdrop-blur-sm"
              onClick={() => scrollToSection('features')}
              data-testid="button-learn-more"
            >
              Explore Features
            </Button>
          </div>

          {/* Stats Preview */}
          <div className="grid grid-cols-1 gap-6 max-w-xs">
            <div className="text-center">
              <div className="font-display text-3xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">Trading</div>
            </div>
          </div>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
    </section>
  );
}
