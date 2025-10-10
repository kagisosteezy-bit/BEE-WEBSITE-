import { UserPlus, Settings, Rocket, TrendingUp } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: UserPlus,
      title: "Sign Up",
      description: "Create your account and connect your exchange API keys securely"
    },
    {
      number: "02",
      icon: Settings,
      title: "Configure",
      description: "Set your trading preferences, risk levels, and strategy parameters"
    },
    {
      number: "03",
      icon: Rocket,
      title: "Activate",
      description: "Launch your bot and let AI take over the trading operations"
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "Profit",
      description: "Watch your portfolio grow with automated, intelligent trading"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-card/20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-primary mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get started in minutes with our simple 4-step process
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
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
                        <div className="font-orbitron text-2xl font-bold text-primary mb-1">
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
                    <h3 className="font-orbitron text-xl font-bold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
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
