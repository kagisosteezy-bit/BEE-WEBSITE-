import { Cpu, Shield, Zap, TrendingUp, Clock, Globe } from "lucide-react";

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
      title: "Proven Results",
      description: "Consistent performance with transparent tracking and reporting"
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
    <section id="features" className="py-24 relative overflow-hidden bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-primary mb-4">
            Powerful Features
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need for successful automated trading
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group p-6 rounded-lg border border-primary/20 bg-card/50 hover-elevate transition-all duration-300"
                data-testid={`feature-${index}`}
                style={{ 
                  boxShadow: '0 0 0 rgba(234, 179, 8, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 25px rgba(234, 179, 8, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 0 rgba(234, 179, 8, 0.1)';
                }}
              >
                <div className="space-y-4">
                  {/* Icon with Hexagon */}
                  <div className="relative w-16 h-16">
                    <div 
                      className="absolute inset-0 bg-primary/10 border-2 border-primary/30 flex items-center justify-center transition-all duration-300 group-hover:border-primary/60"
                      style={{
                        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                      }}
                    >
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-orbitron text-xl font-bold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
