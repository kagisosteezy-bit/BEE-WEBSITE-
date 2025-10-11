import { ShoppingCart, Package, Settings, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: ShoppingCart,
      title: "Purchase",
      description: "Choose Your Option Above Then Purchase",
      hasButton: false
    },
    {
      number: "02",
      icon: Package,
      title: "Package",
      description: "Click Button Below To Receive Your Package, The Package Has Everything You Need To Know About BumbleBee CeeS TradingBot, Also Bring Your Proof Of Payment To Receive Your Powerful Package",
      hasButton: true,
      buttonText: "Receive Package",
      buttonLink: "https://wa.me/27792620133"
    },
    {
      number: "03",
      icon: Settings,
      title: "Bot Installation",
      description: "You Will Get A Free Bot Installation Assistance From Our Team",
      hasButton: false
    },
    {
      number: "04",
      icon: Users,
      title: "Bot Community",
      description: "You Will Be Added Successfully In Group Community Where Members Share Ideas,Results And Many More",
      hasButton: false
    },
    {
      number: "05",
      icon: TrendingUp,
      title: "Profits",
      description: "Watch Your Portfolio Grow With Automated Trading Excellence. Experience Consistent Returns And Achieve Your Financial Goals Through AI-Powered Trading Growth",
      hasButton: false
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-card/20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get started in minutes with our simple 5-step process
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" style={{ top: '4rem' }} />

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div 
                  key={index}
                  className="relative text-center"
                  data-testid={`step-${index}`}
                >
                  {/* Number Circle */}
                  <div className="relative mb-6 inline-block">
                    <div className="w-32 h-32 mx-auto rounded-full border-4 border-primary/30 bg-card flex items-center justify-center relative z-10">
                      <div className="text-center">
                        <div className="font-display text-2xl font-bold text-primary mb-1">
                          {step.number}
                        </div>
                        <Icon className="w-8 h-8 text-primary mx-auto" />
                      </div>
                    </div>
                    <div 
                      className="absolute inset-0 rounded-full bg-primary/20 blur-xl"
                      style={{ animation: `pulse-glow 2s ease-in-out infinite ${index * 0.2}s` }}
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                    {step.hasButton && (
                      <Button 
                        size="sm"
                        className="mt-4"
                        onClick={() => window.open(step.buttonLink, '_blank')}
                        data-testid="button-receive-package"
                      >
                        {step.buttonText}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
