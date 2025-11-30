import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Laptop, CheckCircle2, Tag } from "lucide-react";
import pcBotImage from "@assets/WhatsApp Image 2025-10-23 at 11.34.55_68f95084_1761212676519.jpg";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function ProductShowcase() {
  const products = [
    {
      icon: Laptop,
      title: "PC Bot",
      subtitle: "LOCAL CLIENTS",
      priceLabel: "Cyber Monday Price:",
      price: "1500 ZAR",
      discountPrice: "1500 ZAR",
      savings: "0 ZAR",
      period: "ONCE-OFF",
      borderColor: "lime",
      description: "Professional-grade trading bot for desktop power users",
      features: [
        "ADVANCED TRADINGBOT STRATEGY",
        "WORKS ON ANY BROKER",
        "WORKS ON CURRENCIES & INDICES",
        "WORKS ON FOREX & CRYPTO",
        "WORKS ON MT4 & MT5 PLATFORMS",
        "FEATURES LATEST PLUG & PLAY"
      ]
    },
    {
      icon: Laptop,
      title: "PC Bot",
      subtitle: "INTERNATIONAL CLIENTS",
      priceLabel: "Cyber Monday Price:",
      price: "$145 USD",
      discountPrice: "$145 USD",
      savings: "$0 USD",
      period: "ONCE-OFF",
      borderColor: "blue",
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

  // Countdown Timer - Ends December 2, 2025 at midnight in South African Time (SAST - UTC+2)
  const calculateTimeLeft = () => {
    // Target: December 2, 2025 00:00:00 SAST (midnight)
    const targetDate = new Date('2025-12-02T00:00:00+02:00');
    
    // Current time in South African Time (SAST - UTC+2)
    const now = new Date();
    const sastOffset = 2 * 60; // SAST is UTC+2 (120 minutes)
    const localOffset = now.getTimezoneOffset(); // Local timezone offset in minutes
    const offsetDifference = (sastOffset + localOffset) * 60 * 1000; // Convert to milliseconds
    const nowSAST = new Date(now.getTime() + offsetDifference);
    
    const difference = targetDate.getTime() - nowSAST.getTime();
    
    // If countdown is finished, show zeros
    if (difference <= 0) {
      return { hours: 0, minutes: 0, seconds: 0, expired: true };
    }
    
    // Calculate total hours remaining
    const totalHours = Math.floor(difference / (1000 * 60 * 60));
    
    return {
      hours: totalHours,
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [promoCodes, setPromoCodes] = useState<string[]>(["", ""]);
  const [isPromoApplied, setIsPromoApplied] = useState<boolean[]>([false, false]);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleApplyPromo = (productIndex: number) => {
    const validCode = "BEE2025";
    if (promoCodes[productIndex].trim().toUpperCase() === validCode) {
      const newIsPromoApplied = [...isPromoApplied];
      newIsPromoApplied[productIndex] = true;
      setIsPromoApplied(newIsPromoApplied);
      const discountPrice = products[productIndex].discountPrice;
      toast({
        title: "🎉 Promo Code Applied!",
        description: `You've unlocked the special discount price of ${discountPrice}!`,
        duration: 5000,
      });
    } else {
      const newIsPromoApplied = [...isPromoApplied];
      newIsPromoApplied[productIndex] = false;
      setIsPromoApplied(newIsPromoApplied);
      toast({
        title: "Invalid Promo Code",
        description: "Please check your code and try again.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const handlePromoCodeChange = (productIndex: number, value: string) => {
    const newPromoCodes = [...promoCodes];
    newPromoCodes[productIndex] = value;
    setPromoCodes(newPromoCodes);
  };

  const handleGetStarted = (productIndex: number) => {
    if (productIndex === 0) {
      // First box (Local) -> Navigate to local payment page
      setLocation('/local-payment');
    } else {
      // Second box (International) -> Navigate to international payment page
      setLocation('/international-payment');
    }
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

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index}
                className={`p-8 border-l-4 ${
                  product.borderColor === 'blue' 
                    ? 'border-l-blue-500' 
                    : product.borderColor === 'lime'
                    ? 'border-l-lime-300'
                    : 'border-l-primary'
                } bg-card transition-all duration-300 hover-elevate`}
                data-testid={`card-product-${index}`}
                style={{ 
                  boxShadow: product.borderColor === 'blue' 
                    ? '0 0 20px rgba(59, 130, 246, 0.2)' 
                    : product.borderColor === 'lime'
                    ? '0 0 20px rgba(163, 230, 53, 0.3)'
                    : '0 0 20px rgba(234, 179, 8, 0.1)',
                  borderImage: product.borderColor === 'blue' 
                    ? 'linear-gradient(to bottom, #3b82f6, #1d4ed8) 1' 
                    : product.borderColor === 'lime'
                    ? 'linear-gradient(to bottom, #a3e635, #84cc16) 1'
                    : undefined
                }}
              >
                <div className="space-y-6">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-lg ${
                    product.borderColor === 'blue' 
                      ? 'bg-blue-500/10 border border-blue-500/30' 
                      : product.borderColor === 'lime'
                      ? 'bg-lime-400/10 border border-lime-400/30'
                      : 'bg-primary/10 border border-primary/30'
                  } flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`} />
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className={`font-heading text-2xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'} mb-1`}>
                      {product.title}
                    </h3>
                    <p className={`font-heading text-sm font-bold ${product.borderColor === 'blue' ? 'text-blue-400' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary/80'} mb-2 uppercase tracking-wide`}>
                      {product.subtitle}
                    </p>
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
                    <h4 className={`font-heading text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'} mb-4`}>
                      BOT FEATURES
                    </h4>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'} mt-0.5 flex-shrink-0`} />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & Get Started */}
                  <div className={`pt-4 border-t ${product.borderColor === 'blue' ? 'border-blue-500/20' : product.borderColor === 'lime' ? 'border-lime-400/20' : 'border-primary/20'}`}>
                    {/* Cyber Monday Special Section */}
                    <div className={`mb-6 p-4 ${
                      product.borderColor === 'blue' 
                        ? 'bg-blue-500/5 border border-blue-500/20' 
                        : product.borderColor === 'lime'
                        ? 'bg-lime-400/5 border border-lime-400/20'
                        : 'bg-primary/5 border border-primary/20'
                    } rounded-lg`}>
                      <div className="flex items-center gap-2 justify-center mb-3">
                        <Tag className={`w-4 h-4 ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`} />
                        <span className={`text-sm font-semibold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'} uppercase tracking-wide`}>
                          CYBER MONDAY SPECIAL
                        </span>
                      </div>
                      {/* Countdown Timer */}
                      {!timeLeft.expired ? (
                        <div className="flex items-center justify-center gap-2">
                          <div className={`text-center px-3 py-2 rounded-md ${product.borderColor === 'blue' ? 'bg-blue-500/10' : product.borderColor === 'lime' ? 'bg-lime-400/10' : 'bg-primary/10'}`}>
                            <span className={`font-display text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>
                              {String(timeLeft.hours).padStart(2, '0')}
                            </span>
                            <p className="text-xs text-muted-foreground">HRS</p>
                          </div>
                          <span className={`text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>:</span>
                          <div className={`text-center px-3 py-2 rounded-md ${product.borderColor === 'blue' ? 'bg-blue-500/10' : product.borderColor === 'lime' ? 'bg-lime-400/10' : 'bg-primary/10'}`}>
                            <span className={`font-display text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>
                              {String(timeLeft.minutes).padStart(2, '0')}
                            </span>
                            <p className="text-xs text-muted-foreground">MIN</p>
                          </div>
                          <span className={`text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>:</span>
                          <div className={`text-center px-3 py-2 rounded-md ${product.borderColor === 'blue' ? 'bg-blue-500/10' : product.borderColor === 'lime' ? 'bg-lime-400/10' : 'bg-primary/10'}`}>
                            <span className={`font-display text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>
                              {String(timeLeft.seconds).padStart(2, '0')}
                            </span>
                            <p className="text-xs text-muted-foreground">SEC</p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground text-sm">Special has ended</p>
                      )}
                    </div>

                    {/* Price Display */}
                    <div className="space-y-2 mb-3">
                      {isPromoApplied[index] && (
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground text-sm line-through">Original Price:</span>
                          <div className="flex items-baseline gap-1">
                            <span className="font-display text-lg font-bold text-muted-foreground line-through">
                              {product.price}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">{isPromoApplied[index] ? "Discount Price:" : product.priceLabel}</span>
                        <div className="flex items-baseline gap-1">
                          <span className={`font-display text-2xl font-bold ${isPromoApplied[index] ? 'text-green-500' : product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>
                            {isPromoApplied[index] ? product.discountPrice : product.price}
                          </span>
                          <span className={`text-sm font-semibold ${isPromoApplied[index] ? 'text-green-500' : product.borderColor === 'blue' ? 'text-blue-500' : product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary'}`}>
                            {product.period}
                          </span>
                        </div>
                      </div>
                      {isPromoApplied[index] && (
                        <div className="text-center">
                          <Badge className="bg-green-500/20 text-green-500 border-green-500/30 font-semibold">
                            You Save {product.savings} (50% OFF)
                          </Badge>
                        </div>
                      )}
                    </div>
                    <p className={`text-xs font-semibold text-center mb-3 uppercase tracking-wide ${product.borderColor === 'blue' ? 'text-blue-500/80' : product.borderColor === 'lime' ? 'text-lime-300/80' : 'text-primary/80'}`}>
                      ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
                    </p>
                    <Button 
                      className={`w-full font-semibold ${product.borderColor === 'lime' ? 'bg-lime-400 hover:bg-lime-500 text-black' : product.borderColor === 'blue' ? 'bg-blue-500 hover:bg-blue-600' : ''}`}
                      onClick={() => handleGetStarted(index)}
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
