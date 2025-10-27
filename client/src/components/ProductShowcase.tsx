import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Laptop, CheckCircle2, Tag } from "lucide-react";
import pcBotImage from "@assets/WhatsApp Image 2025-10-23 at 11.34.55_68f95084_1761212676519.jpg";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

export default function ProductShowcase() {
  const products = [
    {
      icon: Laptop,
      title: "PC Bot",
      priceLabel: "Local Price:",
      price: "4999 ZAR",
      discountPrice: "2500 ZAR",
      savings: "2499 ZAR",
      period: "ONCE-OFF",
      borderColor: "primary",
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
      priceLabel: "International Price:",
      price: "$350 USD",
      discountPrice: "$206 USD",
      savings: "$144 USD",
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
  const [promoCodes, setPromoCodes] = useState<string[]>(["", ""]);
  const [isPromoApplied, setIsPromoApplied] = useState<boolean[]>([false, false]);
  const { toast } = useToast();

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
    // First box (Local) -> WhatsApp
    // Second box (International) -> Whop checkout
    const urls = [
      "https://wa.me/27792620133",
      "https://whop.com/checkout/plan_0cd7sMHVLdWD7?d2c=true"
    ];
    window.open(urls[productIndex], '_blank');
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
                    : 'border-l-primary'
                } bg-card transition-all duration-300 hover-elevate`}
                data-testid={`card-product-${index}`}
                style={{ 
                  boxShadow: product.borderColor === 'blue' 
                    ? '0 0 20px rgba(59, 130, 246, 0.2)' 
                    : '0 0 20px rgba(234, 179, 8, 0.1)',
                  borderImage: product.borderColor === 'blue' 
                    ? 'linear-gradient(to bottom, #3b82f6, #1d4ed8) 1' 
                    : undefined
                }}
              >
                <div className="space-y-6">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-lg ${
                    product.borderColor === 'blue' 
                      ? 'bg-blue-500/10 border border-blue-500/30' 
                      : 'bg-primary/10 border border-primary/30'
                  } flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'}`} />
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className={`font-heading text-2xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} mb-2`}>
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
                    <h4 className={`font-heading text-xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} mb-4`}>
                      BOT FEATURES
                    </h4>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} mt-0.5 flex-shrink-0`} />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & Get Started */}
                  <div className="pt-4 border-t border-primary/20">
                    {/* Countdown Timer */}
                    <div className="mb-6">
                      <div className="text-center mb-4">
                        <p className={`${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} text-sm font-semibold uppercase tracking-wide mb-2`}>
                          Limited Time Offer Ends In:
                        </p>
                      </div>
                      <div className="flex justify-center gap-3" data-testid="countdown-timer">
                        {/* Days */}
                        <div className="flex flex-col items-center">
                          <div className={`${
                            product.borderColor === 'blue' 
                              ? 'bg-blue-500/10 border-2 border-blue-500/30' 
                              : 'bg-primary/10 border-2 border-primary/30'
                          } rounded-lg p-3 min-w-[70px]`}>
                            <span className={`font-display text-3xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} block`}>
                              {String(timeLeft.days).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Days</span>
                        </div>

                        {/* Hours */}
                        <div className="flex flex-col items-center">
                          <div className={`${
                            product.borderColor === 'blue' 
                              ? 'bg-blue-500/10 border-2 border-blue-500/30' 
                              : 'bg-primary/10 border-2 border-primary/30'
                          } rounded-lg p-3 min-w-[70px]`}>
                            <span className={`font-display text-3xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} block`}>
                              {String(timeLeft.hours).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Hours</span>
                        </div>

                        {/* Minutes */}
                        <div className="flex flex-col items-center">
                          <div className={`${
                            product.borderColor === 'blue' 
                              ? 'bg-blue-500/10 border-2 border-blue-500/30' 
                              : 'bg-primary/10 border-2 border-primary/30'
                          } rounded-lg p-3 min-w-[70px]`}>
                            <span className={`font-display text-3xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} block`}>
                              {String(timeLeft.minutes).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Mins</span>
                        </div>

                        {/* Seconds */}
                        <div className="flex flex-col items-center">
                          <div className={`${
                            product.borderColor === 'blue' 
                              ? 'bg-blue-500/10 border-2 border-blue-500/30' 
                              : 'bg-primary/10 border-2 border-primary/30'
                          } rounded-lg p-3 min-w-[70px]`}>
                            <span className={`font-display text-3xl font-bold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} block`}>
                              {String(timeLeft.seconds).padStart(2, '0')}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">Secs</span>
                        </div>
                      </div>
                    </div>

                    {/* Promo Code Section */}
                    <div className={`mb-6 p-4 ${
                      product.borderColor === 'blue' 
                        ? 'bg-blue-500/5 border border-blue-500/20' 
                        : 'bg-primary/5 border border-primary/20'
                    } rounded-lg`}>
                      <div className="mb-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Tag className={`w-4 h-4 ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'}`} />
                          <span className={`text-sm font-semibold ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} uppercase tracking-wide`}>
                            Have a Promo Code?
                          </span>
                        </div>
                        <p className={`text-xs ${product.borderColor === 'blue' ? 'text-blue-500/80' : 'text-primary/80'} font-semibold uppercase tracking-wide`}>
                          ENTER PROMO CODE TO GET DISCOUNT
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          type="text"
                          placeholder=""
                          value={promoCodes[index]}
                          onChange={(e) => handlePromoCodeChange(index, e.target.value)}
                          className={`flex-1 uppercase ${
                            product.borderColor === 'blue' 
                              ? 'border-blue-500/30 focus:border-blue-500' 
                              : 'border-primary/30 focus:border-primary'
                          }`}
                          data-testid={`input-promo-code-${index}`}
                          disabled={isPromoApplied[index]}
                        />
                        <Button
                          onClick={() => handleApplyPromo(index)}
                          variant={isPromoApplied[index] ? "default" : "outline"}
                          className="font-semibold"
                          data-testid={`button-apply-promo-${index}`}
                          disabled={isPromoApplied[index]}
                        >
                          {isPromoApplied[index] ? "✓" : ""}
                        </Button>
                      </div>
                      {isPromoApplied[index] && (
                        <div className="mt-2 flex items-center gap-2">
                          <CheckCircle2 className={`w-4 h-4 ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'}`} />
                          <span className={`text-sm ${product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'} font-semibold`}>
                            Discount code active!
                          </span>
                        </div>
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
                          <span className={`font-display text-2xl font-bold ${isPromoApplied[index] ? 'text-green-500' : product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'}`}>
                            {isPromoApplied[index] ? product.discountPrice : product.price}
                          </span>
                          <span className={`text-sm font-semibold ${isPromoApplied[index] ? 'text-green-500' : product.borderColor === 'blue' ? 'text-blue-500' : 'text-primary'}`}>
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
                    <p className="text-xs text-primary/80 font-semibold text-center mb-3 uppercase tracking-wide">
                      ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
                    </p>
                    <Button 
                      className="w-full font-semibold"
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
