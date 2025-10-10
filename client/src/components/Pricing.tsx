import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Smartphone, Laptop } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      icon: Smartphone,
      name: "Mobile Bot",
      price: "$99",
      period: "/month",
      popular: false,
      features: [
        "Real-time market analysis",
        "Up to 5 trading pairs",
        "Mobile app access",
        "Basic support",
        "Cloud execution",
        "Daily reports"
      ]
    },
    {
      icon: Laptop,
      name: "Laptop Bot",
      price: "$199",
      period: "/month",
      popular: true,
      features: [
        "Advanced AI algorithms",
        "Unlimited trading pairs",
        "Desktop & Web access",
        "Priority support 24/7",
        "Custom strategies",
        "Real-time analytics",
        "API integration",
        "Risk management tools"
      ]
    }
  ];

  const handleGetStarted = (planName: string) => {
    console.log(`Get started with ${planName}`);
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background">
      {/* Diagonal gradient accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-primary mb-4">
            Pricing Plans
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the perfect plan for your trading needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <Card 
                key={index}
                className={`relative p-8 border-2 transition-all duration-300 hover-elevate ${
                  plan.popular 
                    ? 'border-primary shadow-[0_0_30px_rgba(234,179,8,0.2)]' 
                    : 'border-card-border'
                }`}
                data-testid={`card-pricing-${index}`}
              >
                {plan.popular && (
                  <Badge 
                    className="absolute -top-3 left-1/2 -translate-x-1/2 animate-pulse-glow"
                    data-testid="badge-popular"
                  >
                    Most Popular
                  </Badge>
                )}

                <div className="space-y-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/30">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Plan Name */}
                  <div>
                    <h3 className="font-orbitron text-2xl font-bold text-foreground mb-2">
                      {plan.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2">
                    <span className="font-orbitron text-5xl font-bold text-primary">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground text-lg">
                      {plan.period}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 pt-4">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button 
                    className="w-full text-lg py-6 font-semibold"
                    size="lg"
                    variant={plan.popular ? "default" : "outline"}
                    onClick={() => handleGetStarted(plan.name)}
                    data-testid={`button-get-started-${plan.name.toLowerCase().replace(' ', '-')}`}
                  >
                    Get Started
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
