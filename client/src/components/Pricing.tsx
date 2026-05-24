import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Smartphone, Laptop, Tag, Clock } from "lucide-react";

const DISCOUNT_END = new Date("2026-05-31T21:00:00Z"); // May 31, 2026 23:00 SAST (UTC+2)

function useCountdown(target: Date) {
  const calc = () => {
    const diff = Math.max(0, target.getTime() - Date.now());
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      mins: Math.floor((diff / (1000 * 60)) % 60),
      secs: Math.floor((diff / 1000) % 60),
      expired: diff <= 0,
    };
  };

  const [time, setTime] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center bg-black border border-primary/40 rounded-lg px-4 py-3 min-w-[72px] shadow-[0_0_12px_rgba(234,179,8,0.15)]"
      data-testid={`countdown-${label.toLowerCase()}`}
    >
      <span className="font-display text-3xl font-bold text-primary leading-none">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
        {label}
      </span>
    </div>
  );
}

export default function Pricing() {
  const { days, hours, mins, secs, expired } = useCountdown(DISCOUNT_END);

  const plans = [
    {
      icon: Smartphone,
      name: "Mobile Bot",
      priceZAR: "R1,500",
      priceUSD: "$82",
      period: "/month",
      popular: false,
      features: [
        "Real-time market analysis",
        "Up to 5 trading pairs",
        "Mobile app access",
        "Basic support",
        "Cloud execution",
        "Daily reports",
      ],
    },
    {
      icon: Laptop,
      name: "Laptop Bot",
      priceZAR: "R1,500",
      priceUSD: "$82",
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
        "Risk management tools",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
            Current Special Below
          </h2>
          <p className="text-muted-foreground text-lg">
            Local pricing — South Africa 🇿🇦
          </p>
        </div>

        {/* Discount banner */}
        {!expired && (
          <div
            className="max-w-3xl mx-auto mb-10 rounded-xl border border-primary/50 bg-primary/5 p-5 flex flex-col items-center gap-4 shadow-[0_0_24px_rgba(234,179,8,0.12)]"
            data-testid="discount-banner"
          >
            {/* Promo badge */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <Tag className="w-5 h-5 text-primary" />
              <span className="font-heading text-lg font-bold text-foreground tracking-wide">
                LIMITED-TIME OFFER
              </span>
              <span className="inline-flex items-center gap-1 bg-primary text-black font-bold font-display text-base px-4 py-1 rounded-full tracking-widest shadow-md">
                🐝 BEE2026
              </span>
              <span className="text-muted-foreground text-sm italic">
                — apply at checkout for your exclusive saving
              </span>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <Clock className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm text-muted-foreground mr-1">
                Offer expires in:
              </span>
              <div className="flex gap-2">
                <CountdownBox value={days} label="Days" />
                <CountdownBox value={hours} label="Hours" />
                <CountdownBox value={mins} label="Mins" />
                <CountdownBox value={secs} label="Secs" />
              </div>
            </div>
          </div>
        )}

        {expired && (
          <div className="max-w-3xl mx-auto mb-10 text-center text-muted-foreground text-sm italic">
            This special offer has ended.
          </div>
        )}

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <Card
                key={index}
                className={`relative p-8 border-2 transition-all duration-300 hover-elevate ${
                  plan.popular
                    ? "border-primary shadow-[0_0_30px_rgba(234,179,8,0.2)]"
                    : "border-card-border"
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
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                      {plan.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span
                        className="font-display text-5xl font-bold text-primary"
                        data-testid={`price-zar-${index}`}
                      >
                        {plan.priceZAR}
                      </span>
                      <span className="text-muted-foreground text-lg">
                        {plan.period}
                      </span>
                    </div>
                    <div
                      className="text-muted-foreground text-sm font-medium"
                      data-testid={`price-usd-${index}`}
                    >
                      ≈ {plan.priceUSD} USD{plan.period}
                    </div>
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
                    data-testid={`button-get-started-${plan.name.toLowerCase().replace(" ", "-")}`}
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
