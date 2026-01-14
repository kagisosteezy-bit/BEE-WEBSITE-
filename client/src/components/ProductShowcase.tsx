import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Laptop, TabletSmartphone, CheckCircle2, Tag } from "lucide-react";
import pcBotImage from "@assets/WhatsApp Image 2025-10-23 at 11.34.55_68f95084_1761212676519.jpg";
import mobileVpsBotImage from "@assets/image_Pippit_202601141801_1768412402649.png";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

export default function ProductShowcase() {
  const products = [
    {
      icon: TabletSmartphone,
      title: "MOBILE VPS BOT",
      subtitle: "PRE-ORDER NOW",
      priceLabel: "Pre-order Price:",
      price: "1500 ZAR",
      originalPrice: "5000 ZAR",
      discountPrice: "1500 ZAR",
      savings: "3500 ZAR",
      period: "ONCE-OFF",
      borderColor: "lime",
      image: mobileVpsBotImage,
      description: "Run MetaTrader 4 & 5 Windows on Your Phone. Trade Anywhere. Trade Anytime.",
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
      subtitle: "LOCAL CLIENTS",
      priceLabel: "Local Price:",
      price: "1500 ZAR",
      originalPrice: "5000 ZAR",
      discountPrice: "1500 ZAR",
      savings: "3500 ZAR",
      period: "ONCE-OFF",
      borderColor: "lime",
      image: pcBotImage,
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
      priceLabel: "International Price:",
      price: "$125 USD",
      originalPrice: "$365 USD",
      discountPrice: "$125 USD",
      savings: "$240 USD",
      period: "ONCE-OFF",
      borderColor: "yellow",
      image: pcBotImage,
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

  // Countdown Timer - Ends November 4, 2025 in South African Time (SAST - UTC+2)
  const calculateTimeLeft = () => {
    // Target: November 4, 2025 23:59:59 SAST
    const targetDate = new Date('2025-11-04T23:59:59+02:00');
    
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
  const [promoCodes, setPromoCodes] = useState<string[]>(["", "", ""]);
  const [isPromoApplied, setIsPromoApplied] = useState<boolean[]>([false, false, false]);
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
    if (productIndex === 0 || productIndex === 1) {
      // First box (Mobile VPS) or Second box (Local) -> Navigate to local payment page
      setLocation('/local-payment');
    } else {
      // Third box (International) -> Navigate to international payment page
      setLocation('/international-payment');
    }
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional-grade trading automation powered by advanced AI algorithms
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card 
                key={index}
                className={`p-8 border-l-4 ${
                  product.borderColor === 'yellow' || product.borderColor === 'primary'
                    ? 'border-l-primary' 
                    : 'border-l-lime-400'
                } bg-card transition-all duration-300 hover-elevate`}
                data-testid={`card-product-${index}`}
                style={{ 
                  boxShadow: product.borderColor === 'yellow' || product.borderColor === 'primary'
                    ? '0 0 20px rgba(234, 179, 8, 0.1)' 
                    : '0 0 20px rgba(163, 230, 53, 0.3)',
                  borderImage: product.borderColor === 'yellow' || product.borderColor === 'primary'
                    ? 'linear-gradient(to bottom, #FFD700, #b8860b) 1' 
                    : 'linear-gradient(to bottom, #a3e635, #65a30d) 1'
                }}
              >
                <div className="space-y-6">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-lg ${
                    product.borderColor === 'lime' 
                      ? 'bg-lime-400/10 border border-lime-400/30' 
                      : 'bg-primary/10 border border-primary/30'
                  } flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'}`} />
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className={`font-heading text-2xl font-bold ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'} mb-1 uppercase`}>
                      {product.title}
                    </h3>
                    <p className={`font-heading text-sm font-bold ${product.borderColor === 'lime' ? 'text-lime-300' : 'text-primary/80'} mb-2 uppercase tracking-wide`}>
                      {product.subtitle}
                    </p>
                    <p className="text-muted-foreground">
                      {product.description}
                    </p>
                  </div>

                  {/* Product Image */}
                  <div className="w-full">
                    <img 
                      src={product.image} 
                      alt={`BumbleBee CeeS ${product.title}`} 
                      className="w-full h-auto rounded-md"
                      data-testid={`img-product-${index}`}
                    />
                  </div>

                  {/* Bot Features Heading */}
                  <div>
                    <h4 className={`font-heading text-xl font-bold ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'} mb-4`}>
                      BOT FEATURES
                    </h4>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'} mt-0.5 flex-shrink-0`} />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & Get Started */}
                  <div className="pt-4 border-t border-primary/20">
                    {/* Promo Code Section */}
                    <div className={`mb-6 p-4 ${
                      product.borderColor === 'lime' 
                        ? 'bg-lime-400/5 border border-lime-400/20' 
                        : 'bg-primary/5 border border-primary/20'
                    } rounded-lg`}>
                      <div className="flex items-center gap-2 justify-center">
                        <Tag className={`w-4 h-4 ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'}`} />
                        <span className={`text-sm font-semibold ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'} uppercase tracking-wide`}>
                          CURRENT SPECIAL BELOW
                        </span>
                      </div>
                    </div>

                    {/* Price Display */}
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">LOCAL CLIENTS</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-lg font-bold text-muted-foreground line-through decoration-red-500 decoration-2">
                            {product.originalPrice}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">{product.priceLabel}</span>
                        <div className="flex items-baseline gap-1">
                          <span className={`font-display text-2xl font-bold ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'}`}>
                            {product.price}
                          </span>
                          <span className={`text-sm font-semibold ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary'}`}>
                            {product.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className={`text-xs font-semibold text-center mb-3 uppercase tracking-wide ${product.borderColor === 'lime' ? 'text-lime-400' : 'text-primary/80'}`}>
                      ONCE-OFF PAYMENT NO EXTRA HIDDEN FEES
                    </p>
                    <Button 
                      className={`w-full font-semibold ${product.borderColor === 'lime' ? 'bg-lime-500 hover:bg-lime-600 text-black' : 'bg-primary hover:bg-primary/90 text-primary-foreground'}`}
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

        <div className="mt-12 flex justify-center">
          <Button 
            size="lg"
            className="px-12 py-8 text-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_30px_rgba(234,179,8,0.3)] hover-elevate active-elevate-2 group"
            onClick={() => setLocation('/international-payment')}
            data-testid="button-get-started-international"
          >
            GET STARTED {" >> "} INTERNATIONAL
          </Button>
        </div>
      </div>
    </section>
  );
}
