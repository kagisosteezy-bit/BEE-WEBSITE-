import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Laptop, CheckCircle2 } from "lucide-react";
import pcBotImage from "@assets/WhatsApp Image 2025-10-23 at 11.34.55_68f95084_1761212676519.jpg";
import { useState, useEffect } from "react";

export default function ProductShowcase() {
  const products = [
    {
      icon: Laptop,
      title: "PC Bot",
      priceLocal: "4999 ZAR",
      period: "ONCE-OFF",
      description: "Professional-grade trading bot for desktop power users",
      features: [
        "ADVANCED TRADINGBOT STRATEGY",
        "WORKS ON ANY BROKER",
        "WORKS ON CURRENCIES & INDICES",
        "WORKS ON FOREX & CRYPTO",
        "WORKS ON MT4 & MT5 PLATFORMS",
        "FEATURES LATEST PLUG & PLAY"
      ]
    }
  ];

  // Countdown Timer - Ends October 31, 2025 in South African Time (SAST - UTC+2)
  const calculateTimeLeft = () => {
    // Target: October 31, 2025 23:59:59 SAST
    const targetDate = new Date('2025-10-31T23:59:59+02:00');
    
    // Current time in South African Time (SAST - UTC+2)
    const now = new Date();
    const sastOffset = 2 * 60; // SAST is UTC+2 (120 minutes)
    const localOffset = now.getTimezoneOffset(); // Local timezone offset in minutes
    const offsetDifference = (sastOffset + localOffset) * 60 * 1000; // Convert to milliseconds
    const nowSAST = new Date(now.getTime() + offsetDifference);
    
    const difference = targetDate.getTime() - nowSAST.getTime();
    
    // If countdown is finished, show zeros
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleGetStarted = (plan: string) => {
    console.log(`Get started with ${plan}`);
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
            PC Bot
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional-grade trading automation powered by advanced AI algorithms
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index}
                className="p-8 border-l-4 border-l-primary bg-card transition-all duration-300 hover-elevate"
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
                    <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {product.description}
                    </p>
                  </div>

                  {/* PC Bot Image */}
                  <div className="w-full">
                    <img 
                      src={pcBotImage} 
                      alt="BumbleBee CeeS PC Automation" 
                      className="w-full h-auto rounded-md"
                      data-testid="img-pc-bot"
                    />
                  </div>

                  {/* Bot Features Heading */}
                  <div>
                    <h4 className="font-heading text-xl font-bold text-primary mb-4">
                      BOT FEATURES
                    </h4>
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

                  {/* Price & Get Started */}
                  <div className="pt-4 border-t border-primary/20">
                    {/* Countdown Timer */}
                    <div className="mb-6">
                      <div className="text-center mb-4">
                        <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-2">
                          Limited Time Offer Ends In:
                        </p>
                      </div>
                      <div className="flex justify-center gap-3" data-testid="countdown-timer">
                        {/* Days */}
                        <div className="flex flex-col items-center">
                          <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-3 min-w-[70px]">
                            <span className="font-display text-3xl font-bold text-primary block">
                              {String(timeLeft.days).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Days</span>
                        </div>

                        {/* Hours */}
                        <div className="flex flex-col items-center">
                          <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-3 min-w-[70px]">
                            <span className="font-display text-3xl font-bold text-primary block">
                              {String(timeLeft.hours).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Hours</span>
                        </div>

                        {/* Minutes */}
                        <div className="flex flex-col items-center">
                          <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-3 min-w-[70px]">
                            <span className="font-display text-3xl font-bold text-primary block">
                              {String(timeLeft.minutes).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Mins</span>
                        </div>

                        {/* Seconds */}
                        <div className="flex flex-col items-center">
                          <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-3 min-w-[70px]">
                            <span className="font-display text-3xl font-bold text-primary block">
                              {String(timeLeft.seconds).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Secs</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">Local Price:</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-2xl font-bold text-primary">
                            {product.priceLocal}
                          </span>
                          <span className="text-primary text-sm font-semibold">
                            {product.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-primary/80 font-semibold text-center mb-3 uppercase tracking-wide">
                      ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
                    </p>
                    <Button 
                      className="w-full font-semibold"
                      onClick={() => handleGetStarted(product.title)}
                      data-testid={`button-get-started-${product.title.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      Get Started
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
