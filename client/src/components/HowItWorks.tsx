import { ShoppingCart, Package, Settings, Users, TrendingUp } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: ShoppingCart,
      title: "Purchase",
      description: "Choose Your Option Above Then Purchase",
    },
    {
      number: "02",
      icon: Package,
      title: "Package",
      description: "Click Button Below To Receive Your Package",
      subDescription: "The Package Has Everything You Need To Know About BumbleBee CeeS TradingBot, Also Bring Your Proof Of Payment To Receive Your Powerful Package",
    },
    {
      number: "03",
      icon: Settings,
      title: "Bot Installation",
      description: "You Will Get A Free Bot Installation Assistance From Our Team",
    },
    {
      number: "04",
      icon: Users,
      title: "Bot Community",
      description: "You Will Be Added Successfully In Group Community Where Members Share Ideas, Results And Many More",
    },
    {
      number: "05",
      icon: TrendingUp,
      title: "Profits",
      description: "Watch Your Portfolio Grow With Automated Trading Excellence. Experience Consistent Returns And Achieve Your Financial Goals Through AI-Powered Trading Growth",
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#070707] hex-pattern">
      {/* Ambient glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-2 border border-primary/40 rounded-sm bg-primary/5 mb-4">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary">
              How It Works
            </h2>
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          </div>
          <p className="text-[#bfbfbf] text-lg max-w-2xl mx-auto">
            Get started in minutes with our simple 5-step process
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute h-px bg-gradient-to-r from-primary/10 via-primary/60 to-primary/10" style={{ top: '4rem', left: 0, right: 0 }} />

            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="relative text-center group"
                  data-testid={`step-${index}`}
                >
                  {/* Circle with neon glow */}
                  <div className="relative mb-6 inline-block">
                    <div className="w-32 h-32 mx-auto rounded-full border-2 border-primary/50 bg-[#0b0b0b] flex items-center justify-center relative z-10 group-hover:border-primary transition-colors duration-300"
                      style={{ boxShadow: '0 0 12px rgba(255,195,0,0.15)' }}
                    >
                      <div className="text-center">
                        <div className="font-display text-2xl font-bold text-primary mb-1">
                          {step.number}
                        </div>
                        <Icon className="w-8 h-8 text-primary mx-auto" />
                      </div>
                    </div>
                    {/* Glow behind circle */}
                    <div
                      className="absolute inset-0 rounded-full bg-primary/15 blur-xl -z-10"
                      style={{ animation: `pulse-glow 2.5s ease-in-out infinite ${index * 0.3}s` }}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative px-2 py-4 border border-primary/10 rounded-lg bg-[#0b0b0b]/80 group-hover:border-primary/30 transition-colors duration-300">
                    {/* Corner frames */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-primary/50" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/50" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-primary/50" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-primary/50" />

                    <h3 className="font-heading text-base font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-[#bfbfbf] text-xs leading-relaxed">
                      {step.description}
                    </p>
                    {step.subDescription && (
                      <p className="text-[#bfbfbf] text-xs mt-2 leading-relaxed">
                        {step.subDescription}
                      </p>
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
