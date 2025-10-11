import { Cpu, Shield, Zap, TrendingUp, Clock, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: "AI-Powered",
      description: "Advanced machine learning algorithms analyze market trends in real-time"
    },
    {
      icon: Shield,
      title: "Secure Trading",
      description: "Bank-level encryption and secure API integration for your safety"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades in milliseconds with our optimized infrastructure"
    },
    {
      icon: TrendingUp,
      title: "Proven Results & Accuracy",
      description: "Watch Client Results, Consistent performance with transparent tracking and reporting"
    },
    {
      icon: TrendingUp,
      title: "Proven Bot Execution",
      description: "Watch how Our Tradingbot Plug and play, Watch how it execute trades. Experience seamless automation with real-time trade execution and precision-driven performance that delivers consistent results.",
      link: "https://www.instagram.com/bumblebee_cee_s?igsh=MTZwamdoaHc4cnY2ZQ=="
    },
    {
      icon: Clock,
      title: "24/7 Operation",
      description: "Never miss an opportunity with round-the-clock automated trading"
    },
    {
      icon: Globe,
      title: "Multi-Exchange",
      description: "Connect to multiple exchanges and trade across global markets"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-background">
      {/* Diagonal Split Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" 
             style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 100%)' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
            Powerful Features
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need for successful automated trading
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group relative"
                data-testid={`feature-${index}`}
              >
                {/* Glowing Border Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-yellow-500/50 rounded-lg opacity-0 group-hover:opacity-100 blur transition duration-300" />
                
                <div className="relative p-8 rounded-lg bg-card border border-primary/20 hover-elevate transition-all duration-300">
                  <div className="flex items-start gap-4">
                    {/* Icon Circle */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 border-2 border-primary/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                      {(feature.title === "Proven Results & Accuracy" || feature.title === "Proven Bot Execution") && (
                        <Button 
                          size="sm"
                          className="mt-3"
                          onClick={() => window.open(
                            feature.title === "Proven Results & Accuracy" 
                              ? 'https://t.me/MASSrsik8xur9AM' 
                              : 'https://www.instagram.com/bumblebee_cee_s?igsh=MTZwamdoaHc4cnY2ZQ==', 
                            '_blank'
                          )}
                          data-testid={`button-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          Click Here
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {/* Accent Line */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-transparent w-0 group-hover:w-full transition-all duration-500" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
