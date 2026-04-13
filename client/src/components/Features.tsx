import { Cpu, Zap, TrendingUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import astronautBackground from "@assets/astronaut-space-background.jpg";

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: "AI-Powered",
      description: "Advanced machine learning algorithms analyze market trends in real-time"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute trades in milliseconds with our optimized infrastructure"
    },
    {
      icon: TrendingUp,
      title: "Proven Results & Accuracy",
      description: "Watch Client Results, Consistent performance with transparent tracking and reporting",
      hasButton: true,
      buttonAction: "scroll"
    },
    {
      icon: TrendingUp,
      title: "Proven Bot Execution",
      description: "Watch how Our Tradingbot Plug and play, Watch how it execute trades. Experience seamless automation with real-time trade that delivers consistent results.",
      hasButton: true,
      buttonAction: "link",
      link: "https://www.instagram.com/bumblebee_cee_s?igsh=MTZwamdoaHc4cnY2ZQ=="
    },
    {
      icon: Clock,
      title: "24/7 Operation",
      description: "Never miss an opportunity with round-the-clock automated trading"
    }
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden bg-background hex-pattern">
      {/* Space background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${astronautBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-2 border border-primary/40 rounded-sm bg-primary/5">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary">
              Powerful Features
            </h2>
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          </div>
          <p className="text-[#bfbfbf] text-lg max-w-2xl mx-auto">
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
                {/* Corner frames */}
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/60 z-10 transition-all duration-300 group-hover:border-primary" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/60 z-10 transition-all duration-300 group-hover:border-primary" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/60 z-10 transition-all duration-300 group-hover:border-primary" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/60 z-10 transition-all duration-300 group-hover:border-primary" />

                {/* Hover glow bg */}
                <div className="absolute -inset-[1px] rounded-lg bg-gradient-to-br from-primary/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-100 blur-sm transition duration-400" />

                <div className="relative p-7 rounded-lg bg-[#0b0b0b] border border-primary/20 group-hover:border-primary/50 transition-all duration-300"
                  style={{ boxShadow: '0 0 0 rgba(255,195,0,0)' }}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-primary/60 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#bfbfbf] text-sm leading-relaxed">
                    {feature.description}
                  </p>

                  {(feature as any).hasButton && (
                    <Button
                      size="sm"
                      className="mt-4 bg-primary/10 border border-primary/40 text-primary hover:bg-primary/20 font-bold tracking-wide"
                      variant="outline"
                      onClick={() => {
                        if ((feature as any).buttonAction === 'scroll') {
                          document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          window.open((feature as any).link, '_blank');
                        }
                      }}
                      data-testid={`button-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Click Here
                    </Button>
                  )}

                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary to-transparent w-0 group-hover:w-full transition-all duration-500 rounded-bl-lg" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
