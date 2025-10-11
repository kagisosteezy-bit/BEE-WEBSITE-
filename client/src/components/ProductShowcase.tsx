import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Laptop, CheckCircle2, Layers } from "lucide-react";

export default function ProductShowcase() {
  const products = [
    {
      icon: Smartphone,
      title: "Mobile Bot",
      description: "Trade on-the-go with our powerful mobile trading bot",
      features: [
        "Real-time market analysis",
        "Push notifications for trades",
        "iOS & Android compatible",
        "Cloud-based execution",
        "24/7 automated trading"
      ]
    },
    {
      icon: Laptop,
      title: "Laptop Bot",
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

  const pricingOptions = [
    {
      icon: Smartphone,
      title: "MOBILE BOT",
      price: "$99",
      period: "/month",
      popular: false
    },
    {
      icon: Layers,
      title: "ALL IN ONE",
      price: "$249",
      period: "/month",
      popular: true
    },
    {
      icon: Laptop,
      title: "LAPTOP BOT",
      price: "$199",
      period: "/month",
      popular: false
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

                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button 
                      size="lg" 
                      className="font-bold text-lg group"
                      data-testid="button-preorder-mobile"
                    >
                      Reserve Your Spot
                      <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="font-semibold text-lg"
                      data-testid="button-learn-more-mobile"
                    >
                      Learn More
                    </Button>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-primary/20">
                    <div>
                      <div className="font-display text-2xl font-bold text-primary">500+</div>
                      <div className="text-sm text-muted-foreground">Pre-Orders</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-primary">24/7</div>
                      <div className="text-sm text-muted-foreground">Trading</div>
                    </div>
                    <div>
                      <div className="font-display text-2xl font-bold text-primary">AI</div>
                      <div className="text-sm text-muted-foreground">Powered</div>
                    </div>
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
                className="p-8 border-l-4 border-l-primary bg-card hover-elevate transition-all duration-300"
                data-testid={`card-product-${index}`}
                style={{ boxShadow: '0 0 20px rgba(234, 179, 8, 0.1)' }}
              >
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
                </div>
              </Card>
            );
          })}
        </div>

        {/* Pricing Options */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <div
                key={index}
                className="relative"
                data-testid={`pricing-option-${index}`}
              >
                {option.popular && (
                  <Badge 
                    className="absolute -top-3 left-1/2 -translate-x-1/2 animate-pulse-glow z-10"
                    data-testid="badge-most-popular"
                  >
                    Most Popular
                  </Badge>
                )}
                
                <Card 
                  className={`p-6 text-center border-2 transition-all duration-300 hover-elevate ${
                    option.popular 
                      ? 'border-primary shadow-[0_0_30px_rgba(234,179,8,0.2)]' 
                      : 'border-card-border'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center mx-auto">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {option.title}
                    </h3>

                    {/* Price */}
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="font-display text-4xl font-bold text-primary">
                        {option.price}
                      </span>
                      <span className="text-muted-foreground">
                        {option.period}
                      </span>
                    </div>

                    {/* Get Started Button */}
                    <Button 
                      className="w-full font-semibold"
                      variant={option.popular ? "default" : "outline"}
                      onClick={() => handleGetStarted(option.title)}
                      data-testid={`button-get-started-${option.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Get Started
                    </Button>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
