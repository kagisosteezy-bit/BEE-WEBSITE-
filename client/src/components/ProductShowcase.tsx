import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Laptop, TabletSmartphone, CheckCircle2, Tag, Zap } from "lucide-react";
import pcBotImage from "@assets/WhatsApp Image 2025-10-23 at 11.34.55_68f95084_1761212676519.jpg";
import mobileVpsBotImage from "@assets/3405CB4A-85FE-442D-BB91-F3DC40DC93B0_(1)_1771757597422.png";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const CornerFrames = ({ isLime }: { isLime: boolean }) => (
  <>
    <div className={`absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 ${isLime ? 'border-lime-400' : 'border-primary'} z-10`} />
    <div className={`absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 ${isLime ? 'border-lime-400' : 'border-primary'} z-10`} />
    <div className={`absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 ${isLime ? 'border-lime-400' : 'border-primary'} z-10`} />
    <div className={`absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 ${isLime ? 'border-lime-400' : 'border-primary'} z-10`} />
  </>
);

export default function ProductShowcase() {
  const products = [
    {
      icon: Laptop,
      title: "PC Bot",
      subtitle: "",
      priceLabel: "INTERNATIONAL PRICE:",
      price: "2000 ZAR",
      originalPrice: "$165 USD",
      discountPrice: "2000 ZAR",
      savings: "3500 ZAR",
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
    },
    {
      icon: TabletSmartphone,
      title: "MOBILE VPS BOT",
      subtitle: "",
      priceLabel: "INTERNATIONAL PRICE:",
      price: "2005 ZAR",
      originalPrice: "$166 USD",
      discountPrice: "2005 ZAR",
      savings: "3500 ZAR",
      period: "ONCE-OFF",
      borderColor: "lime",
      image: mobileVpsBotImage,
      description: "Run MetaTrader 4 & 5 Windows on Your Phone Without A PC. Trade Anywhere. Trade Anytime.",
      features: [
        "WORKS ON IOS & ANDROID WITH GOOD RAM",
        "FREE INSTALLATION",
        "ADVANCED TRADINGBOT STRATEGY",
        "WORKS ON ANY BROKER",
        "WORKS ON CURRENCIES & INDICES",
        "WORKS ON FOREX & CRYPTO",
        "WORKS ON MT4 & MT5 PLATFORMS",
        "FEATURES LATEST PLUG & PLAY",
        "CLIENT VPS REQUIRES $9-14 permonth",
        "STILL ACCESSIBLE THROUGH PC AT ANYTIME"
      ]
    }
  ];

  const calculateTimeLeft = () => {
    const targetDate = new Date('2025-11-04T23:59:59+02:00');
    const now = new Date();
    const sastOffset = 2 * 60;
    const localOffset = now.getTimezoneOffset();
    const offsetDifference = (sastOffset + localOffset) * 60 * 1000;
    const nowSAST = new Date(now.getTime() + offsetDifference);
    const difference = targetDate.getTime() - nowSAST.getTime();
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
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
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleApplyPromo = (productIndex: number) => {
    const validCode = "BEE2025";
    if (promoCodes[productIndex].trim().toUpperCase() === validCode) {
      const newIsPromoApplied = [...isPromoApplied];
      newIsPromoApplied[productIndex] = true;
      setIsPromoApplied(newIsPromoApplied);
      toast({
        title: "🎉 Promo Code Applied!",
        description: `You've unlocked the special discount price of ${products[productIndex].discountPrice}!`,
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

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background hex-pattern">
      {/* Ambient glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional-grade trading automation powered by advanced AI algorithms
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {products.map((product, index) => {
            const isLime = product.borderColor === 'lime';
            const Icon = product.icon;
            const accentColor = isLime ? 'text-lime-400' : 'text-primary';
            const borderClass = isLime ? 'border-lime-400/40' : 'border-primary/40';
            const glowClass = isLime ? 'neon-card-lime' : 'neon-card-yellow';
            const bgAccent = isLime ? 'bg-lime-400/5' : 'bg-primary/5';
            const iconBg = isLime ? 'bg-lime-400/10 border-lime-400/30' : 'bg-primary/10 border-primary/30';
            const iconColor = isLime ? 'text-lime-400' : 'text-primary';
            const checkColor = isLime ? 'text-lime-400' : 'text-primary';
            const btnClass = isLime
              ? 'bg-lime-500 hover:bg-lime-400 text-black font-bold'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground font-bold';

            return (
              <div
                key={index}
                className={`relative rounded-lg ${glowClass} group`}
                data-testid={`card-product-${index}`}
              >
                {/* Corner frames */}
                <CornerFrames isLime={isLime} />

                {/* Animated border glow line (top) */}
                <div
                  className={`absolute top-0 left-8 right-8 h-px ${isLime ? 'bg-lime-400' : 'bg-primary'} opacity-60`}
                  style={{ animation: 'border-glow 2.5s ease-in-out infinite' }}
                />
                <div
                  className={`absolute bottom-0 left-8 right-8 h-px ${isLime ? 'bg-lime-400' : 'bg-primary'} opacity-40`}
                  style={{ animation: 'border-glow 2.5s ease-in-out infinite 1.25s' }}
                />

                {/* Card body */}
                <div className={`relative rounded-lg border ${borderClass} bg-[#0b0b0b] p-8 space-y-6`}>

                  {/* Icon + title row */}
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-lg ${iconBg} border flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${iconColor}`} />
                    </div>
                    <div>
                      <h3 className={`font-heading text-2xl font-bold ${accentColor} uppercase tracking-wider`}>
                        {product.title}
                      </h3>
                      <p className="text-[#bfbfbf] text-sm mt-0.5">{product.description}</p>
                    </div>
                  </div>

                  {/* Product Image — wrapped in glowing border */}
                  <div className={`relative rounded-lg overflow-hidden border ${isLime ? 'border-lime-400/30' : 'border-primary/30'} p-1`}
                    style={{ boxShadow: isLime ? '0 0 20px rgba(163,230,53,0.12), inset 0 0 20px rgba(163,230,53,0.04)' : '0 0 20px rgba(255,195,0,0.12), inset 0 0 20px rgba(255,195,0,0.04)' }}
                  >
                    <img
                      src={product.image}
                      alt={`BumbleBee CeeS ${product.title}`}
                      className="w-full h-auto rounded-md"
                      data-testid={`img-product-${index}`}
                    />
                    {/* Subtle scan line overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none rounded-md" />
                  </div>

                  {/* BOT FEATURES label — futuristic tab style */}
                  <div className="flex items-center gap-3">
                    <div className={`h-px flex-1 ${isLime ? 'bg-lime-400/30' : 'bg-primary/30'}`} />
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-sm border ${isLime ? 'border-lime-400/50 bg-lime-400/10' : 'border-primary/50 bg-primary/10'}`}>
                      <Zap className={`w-3.5 h-3.5 ${accentColor}`} />
                      <span className={`font-heading text-xs font-bold ${accentColor} tracking-[0.25em] uppercase`}>
                        BOT FEATURES
                      </span>
                      <Zap className={`w-3.5 h-3.5 ${accentColor}`} />
                    </div>
                    <div className={`h-px flex-1 ${isLime ? 'bg-lime-400/30' : 'bg-primary/30'}`} />
                  </div>

                  {/* Features list */}
                  <ul className="space-y-2.5">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className={`w-5 h-5 ${checkColor} mt-0.5 flex-shrink-0`} />
                        <span className={`text-sm ${feature.includes('CLIENT VPS REQUIRES') ? `${accentColor} font-bold` : 'text-[#cfcfcf]'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Pricing & CTA */}
                  <div className={`pt-5 border-t ${isLime ? 'border-lime-400/20' : 'border-primary/20'}`}>
                    {/* Special banner */}
                    <div className={`mb-5 p-3 rounded-sm border ${isLime ? 'border-lime-400/20 bg-lime-400/5' : 'border-primary/20 bg-primary/5'} flex items-center justify-center gap-2`}>
                      <Tag className={`w-4 h-4 ${accentColor}`} />
                      <span className={`text-sm font-semibold ${accentColor} uppercase tracking-widest`}>
                        CURRENT SPECIAL BELOW
                      </span>
                    </div>

                    {/* Price rows */}
                    <div className="space-y-2 mb-4">
                      {index === 0 && (
                        <p className={`text-xs font-bold ${accentColor} text-center uppercase tracking-tight mb-3`}>
                          ONCE-OFF PAYMENT · NO EXTRA HIDDEN FEES
                        </p>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-[#bfbfbf] text-sm">{product.priceLabel}</span>
                        <span className="font-bold text-[#bfbfbf] line-through text-sm">{product.originalPrice}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#bfbfbf] text-sm">LOCAL PRICE :</span>
                        <span className={`font-display text-2xl font-bold ${accentColor}`}>{product.price}</span>
                      </div>
                    </div>

                    {/* CTA buttons */}
                    <div className="space-y-3">
                      <Button
                        className={`w-full font-semibold text-base py-5 ${btnClass} transition-all duration-200`}
                        onClick={() => setLocation('/local-payment')}
                        data-testid={`button-get-started-${product.title.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Get Started › Local
                      </Button>
                      <Button
                        variant="outline"
                        className={`w-full font-bold ${isLime ? 'border-lime-400/50 text-lime-400 hover:bg-lime-400/10' : 'border-primary/50 text-primary hover:bg-primary/10'} bg-transparent py-5`}
                        onClick={() => setLocation('/international-payment')}
                        data-testid={`button-get-started-international-${index}`}
                      >
                        GET STARTED ›› INTERNATIONAL
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="mt-16 max-w-4xl mx-auto text-center border-t border-primary/20 pt-8 px-4">
          <p className="text-muted-foreground text-sm leading-relaxed italic">
            <span className="font-bold text-primary not-italic">Disclaimer :</span><br />
            Forex trading provides access to global financial markets and potential opportunities. As with any form of trading, there is an element of risk, and results can vary depending on market conditions and individual decisions. We encourage traders to stay informed, manage risk carefully, and trade at a level that suits their experience. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </section>
  );
}
