import { Card } from "@/components/ui/card";
import { Smartphone, Laptop, CheckCircle2 } from "lucide-react";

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

  return (
    <section className="py-24 relative overflow-hidden">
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
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-primary mb-4">
            Choose Your Platform
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Both platforms powered by the same advanced AI algorithms
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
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
                    <h3 className="font-orbitron text-2xl font-bold text-primary mb-2">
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
      </div>
    </section>
  );
}
