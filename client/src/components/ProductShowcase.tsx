import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Laptop, CheckCircle2 } from "lucide-react";
import laptopBotImage from "@assets/WhatsApp Image 2025-10-23 at 11.34.55_68f95084_1761212676519.jpg";

export default function ProductShowcase() {
  const products = [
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
            Laptop Bot
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional-grade trading automation powered by advanced AI algorithms
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index}
                className="p-8 border-l-4 border-l-primary bg-card transition-all duration-300 hover-elevate"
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

                  {/* Laptop Bot Image */}
                  <div className="w-full">
                    <img 
                      src={laptopBotImage} 
                      alt="BumbleBee CeeS PC Automation" 
                      className="w-full h-auto rounded-md"
                      data-testid="img-laptop-bot"
                    />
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
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
