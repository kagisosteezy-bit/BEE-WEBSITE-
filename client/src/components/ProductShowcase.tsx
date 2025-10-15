import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Laptop, CheckCircle2, Layers } from "lucide-react";
import bundleImage from "@assets/WhatsApp Image 2025-10-15 at 20.27.03_4f64e61d_1760554285121.jpg";

export default function ProductShowcase() {
  const products = [
    {
      icon: Smartphone,
      title: "Mobile Bot",
      priceLocal: "5700 ZAR",
      priceInternational: "$350",
      period: "ONCE-OFF",
      description: "Trade on-the-go with our powerful mobile trading bot",
      features: [
        "Real-time market analysis",
        "Push notifications for trades",
        "iOS & Android compatible",
        "Cloud-based execution",
        "24/7 automated trading"
      ],
      comingSoon: true
    },
    {
      icon: Laptop,
      title: "Laptop Bot",
      priceLocal: "2500 ZAR",
      priceInternational: "$180",
      period: "ONCE-OFF",
      description: "Professional-grade trading bot for desktop power users",
      features: [
        "Advanced charting tools",
        "Multi-exchange support",
        "Customizable strategies",
        "High-frequency trading",
        "Detailed analytics dashboard"
      ]
    }
  ];


  const handleGetStarted = (plan: string) => {
    console.log(`Get started with ${plan}`);
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: `linear-gradient(hsl(45 100% 50% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(45 100% 50% / 0.5) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
            Choose Your Platform
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Both platforms powered by the same advanced AI algorithms
          </p>
        </div>

        {/* Mobile Bot Pre-Order Section */}
        <div className="mb-20 relative" data-testid="section-mobile-preorder">
          <div className="relative max-w-4xl mx-auto">
            {/* Glowing Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-yellow-500/30 to-primary/20 blur-3xl animate-pulse" />
            
            <Card className="relative overflow-hidden border-2 border-primary/50 bg-card/80 backdrop-blur-sm">
              {/* Animated Scanline Effect */}
              <div className="absolute inset-0 opacity-20">
                <div 
                  className="absolute w-full h-32 bg-gradient-to-b from-transparent via-primary/50 to-transparent animate-scan"
                  style={{
                    animation: 'scan 3s linear infinite'
                  }}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
                {/* Left: Mobile Device Visual */}
                <div className="relative flex justify-center" data-testid="container-mobile-device">
                  {/* Orbiting Rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 rounded-full border-2 border-primary/30 animate-spin-slow" />
                    <div className="absolute w-52 h-52 rounded-full border-2 border-yellow-500/20 animate-spin-reverse" />
                  </div>

                  {/* Mobile Device Icon with Glow */}
                  <div className="relative z-10">
                    <div className="absolute inset-0 bg-primary/30 blur-2xl animate-pulse" />
                    <div className="relative bg-gradient-to-br from-primary/20 to-yellow-500/20 p-8 rounded-3xl border-2 border-primary/40">
                      <Smartphone className="w-32 h-32 text-primary animate-float" />
                    </div>
                  </div>

                  {/* Floating Particles */}
                  <div className="absolute top-0 left-0 w-2 h-2 bg-primary rounded-full animate-float-particle" />
                  <div className="absolute top-1/4 right-0 w-3 h-3 bg-yellow-500 rounded-full animate-float-particle-delayed" />
                  <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float-particle-slow" />
                </div>

                {/* Right: Pre-Order Content */}
                <div className="space-y-6 text-center md:text-left">
                  <Badge className="inline-flex animate-pulse-glow text-base px-4 py-1" data-testid="badge-pre-order">
                    PRE-ORDER NOW
                  </Badge>

                  <h3 className="font-aggressive text-4xl md:text-5xl text-primary leading-tight tracking-wider">
                    MOBILE BOT
                  </h3>

                  <p className="text-xl text-foreground/90 font-heading">
                    Trade Anywhere, Anytime
                  </p>

                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Experience the future of mobile trading with our revolutionary AI-powered bot. 
                    Lightning-fast execution, real-time analytics, and intelligent automation - all in the palm of your hand.
                  </p>

                  {/* Pre-Order Pricing */}
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Local Price:</span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-2xl font-bold text-primary">3500 ZAR</span>
                        <span className="text-primary text-sm font-semibold">ONCE-OFF</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">International:</span>
                      <div className="flex items-baseline gap-1">
                        <span className="font-display text-2xl font-bold text-primary">$250</span>
                        <span className="text-primary text-sm font-semibold">ONCE-OFF</span>
                      </div>
                    </div>
                    <p className="text-xs text-primary/80 font-semibold text-center pt-2 uppercase tracking-wide">
                      ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
                    </p>
                  </div>

                  <div className="pt-4">
                    <Button 
                      size="lg" 
                      className="font-bold text-lg group w-full sm:w-auto"
                      data-testid="button-preorder-mobile"
                    >
                      Click Here To PRE-ORDER
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index}
                className={`p-8 border-l-4 border-l-primary bg-card transition-all duration-300 relative overflow-visible ${
                  product.comingSoon ? 'opacity-40 pointer-events-none' : 'hover-elevate'
                }`}
                data-testid={`card-product-${index}`}
                style={{ boxShadow: '0 0 20px rgba(234, 179, 8, 0.1)' }}
              >
                {product.comingSoon && (
                  <Badge 
                    className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 animate-pulse-glow font-aggressive text-lg px-6 py-2 tracking-wider"
                    data-testid="badge-coming-soon"
                  >
                    COMING SOON
                  </Badge>
                )}
                <div className="space-y-6">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/30">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {product.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & Get Started */}
                  <div className="pt-4 border-t border-primary/20">
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">Local Price:</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-2xl font-bold text-primary">
                            {product.priceLocal}
                          </span>
                          <span className="text-primary text-sm font-semibold">
                            {product.period}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">International:</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-2xl font-bold text-primary">
                            {product.priceInternational}
                          </span>
                          <span className="text-primary text-sm font-semibold">
                            {product.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-primary/80 font-semibold text-center mb-3 uppercase tracking-wide">
                      ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
                    </p>
                    <Button 
                      className="w-full font-semibold"
                      onClick={() => handleGetStarted(product.title)}
                      data-testid={`button-get-started-${product.title.toLowerCase().replace(/\s+/g, '-')}`}
                      disabled={product.comingSoon}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* All In One - Most Popular Option */}
        <div className="relative max-w-md mx-auto" data-testid="pricing-all-in-one">
          <Badge 
            className="absolute -top-3 left-1/2 -translate-x-1/2 animate-pulse-glow z-10"
            data-testid="badge-most-popular"
          >
            Most Popular
          </Badge>
          
          <Card className="p-8 text-center border-2 border-primary shadow-[0_0_30px_rgba(234,179,8,0.2)] hover-elevate transition-all duration-300 bg-white">
            <div className="space-y-6">
              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-black/10 border-2 border-black/30 flex items-center justify-center mx-auto">
                <Layers className="w-8 h-8 text-black" />
              </div>

              {/* Title */}
              <h3 className="font-aggressive text-3xl text-black tracking-wider">
                2 IN ONE
              </h3>

              {/* Bundle Image */}
              <div className="w-full max-w-sm mx-auto">
                <img 
                  src={bundleImage} 
                  alt="BumbleBee CeeS Mobile and PC Bundle" 
                  className="w-full h-auto rounded-md"
                  data-testid="img-bundle"
                />
              </div>

              {/* Price */}
              <div className="space-y-3">
                <div className="text-center">
                  <p className="text-orange-600 text-sm mb-1">Local Price</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display text-4xl font-bold text-black">
                      8000 ZAR
                    </span>
                    <span className="text-black font-semibold">
                      ONCE-OFF
                    </span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-orange-600 text-sm mb-1">International</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display text-4xl font-bold text-black">
                      $515
                    </span>
                    <span className="text-black font-semibold">
                      ONCE-OFF
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-orange-600 font-semibold text-center uppercase tracking-wide">
                ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
              </p>

              <p className="text-black">
                Get both Mobile Bot and Laptop Bot in one powerful package
              </p>

              {/* Get Started Button */}
              <Button 
                size="lg"
                className="w-full font-bold text-lg"
                onClick={() => handleGetStarted("ALL IN ONE")}
                data-testid="button-get-started-all-in-one"
              >
                Get Started
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
