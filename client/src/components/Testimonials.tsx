import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export default function Testimonials() {
  //todo: remove mock functionality
  const testimonials = [
    {
      name: "Alex Thompson",
      role: "Day Trader",
      content: "BumbleBee CeeS has completely transformed my trading strategy. The AI is incredibly accurate and has increased my profits by 300%.",
      rating: 5
    },
    {
      name: "Sarah Chen",
      role: "Crypto Investor",
      content: "The mobile bot is a game-changer. I can monitor and execute trades anywhere, anytime. Highly recommended for serious traders.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Portfolio Manager",
      content: "Professional-grade tools with enterprise-level security. The laptop bot handles complex strategies effortlessly.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-primary mb-4">
            What Traders Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of successful traders using BumbleBee CeeS
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-6 border border-primary/20 bg-card/50 hover-elevate transition-all duration-300"
              data-testid={`testimonial-${index}`}
            >
              <div className="space-y-4">
                {/* Quote Mark */}
                <div className="text-5xl text-primary/30 font-serif leading-none">"</div>

                {/* Rating */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-foreground italic">
                  {testimonial.content}
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-primary/20">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
