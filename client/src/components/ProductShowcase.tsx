import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Laptop, TabletSmartphone, CheckCircle2, Tag, Zap, Ticket } from "lucide-react";
import pcBotImage from "@assets/BumbleBee_Cees_PC_smart_system_1776077324680.png";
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

const TimeBox = ({ value, label, isLime }: { value: number; label: string; isLime: boolean }) => (
  <div className={`flex flex-col items-center justify-center rounded-md border ${isLime ? 'border-lime-400/40 bg-lime-400/5' : 'border-primary/40 bg-primary/5'} px-2 py-1.5 min-w-[48px]`}>
    <span className={`font-display text-xl font-bold leading-none ${isLime ? 'text-lime-400' : 'text-primary'}`}>
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-0.5">{label}</span>
  </div>
);

export default function ProductShowcase() {
  const products = [
    {
      icon: Laptop,
      title: "PC Bot",
      subtitle: "",
      priceLabel: "INTERNATIONAL PRICE:",
      price: "1500 ZAR",
      discountedPrice: "1200 ZAR",
      originalPrice: "$122 USD",
      discountedUSD: "$100 USD",
      discountPrice: "1200 ZAR",
      savings: "300 ZAR",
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
      price: "1500 ZAR",
      discountedPrice: "1200 ZAR",
      originalPrice: "$122 USD",
      discountedUSD: "$100 USD",
      discountPrice: "1200 ZAR",
      savings: "300 ZAR",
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

  // Discount ends: 2026/06/01 at 23:30 SAST (UTC+2)
  const DISCOUNT_END = new Date('2026-06-01T23:30:00+02:00');

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = DISCOUNT_END.getTime() - now.getTime();
    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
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
  const [, setLocation] = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const discountExpired = DISCOUNT_END.getTime() - Date.now() <= 0;

  const handleApplyPromo = (productIndex: number) => {
    const validCode = "BEE2026";
    if (promoCodes[productIndex].trim().toUpperCase() === validCode) {
      const updated = [...isPromoApplied];
      updated[productIndex] = true;
      setIsPromoApplied(updated);
      toast({
        title: "🎉 Discount Applied!",
        description: `Special price unlocked: ${products[productIndex].discountedPrice}!`,
        duration: 5000,
      });
    } else {
      const updated = [...isPromoApplied];
      updated[productIndex] = false;
      setIsPromoApplied(updated);
      toast({
        title: "Invalid Code",
        description: "Please check your discount code and try again.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  const handlePromoCodeChange = (productIndex: number, value: string) => {
    const updated = [...promoCodes];
    updated[productIndex] = value;
    setPromoCodes(updated);
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-background hex-pattern">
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
            const iconBg = isLime ? 'bg-lime-400/10 border-lime-400/30' : 'bg-primary/10 border-primary/30';
            const iconColor = isLime ? 'text-lime-400' : 'text-primary';
            const checkColor = isLime ? 'text-lime-400' : 'text-primary';
            const btnClass = isLime
              ? 'bg-lime-500 hover:bg-lime-400 text-black font-bold'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground font-bold';
            const promoApplied = isPromoApplied[index];

            return (
              <div
                key={index}
                className={`relative rounded-lg ${glowClass} group`}
                data-testid={`card-product-${index}`}
              >
                <CornerFrames isLime={isLime} />
                <div
                  className={`absolute top-0 left-8 right-8 h-px ${isLime ? 'bg-lime-400' : 'bg-primary'} opacity-60`}
                  style={{ animation: 'border-glow 2.5s ease-in-out infinite' }}
                />
                <div
                  className={`absolute bottom-0 left-8 right-8 h-px ${isLime ? 'bg-lime-400' : 'bg-primary'} opacity-40`}
                  style={{ animation: 'border-glow 2.5s ease-in-out infinite 1.25s' }}
                />

                <div className={`relative rounded-lg border ${borderClass} bg-[#0b0b0b] p-8 space-y-6`}>

                  {/* Icon + title */}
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

                  {/* Product image */}
                  <div className={`relative rounded-lg overflow-hidden border ${isLime ? 'border-lime-400/30' : 'border-primary/30'} p-1`}
                    style={{ boxShadow: isLime ? '0 0 20px rgba(163,230,53,0.12), inset 0 0 20px rgba(163,230,53,0.04)' : '0 0 20px rgba(255,195,0,0.12), inset 0 0 20px rgba(255,195,0,0.04)' }}
                  >
                    <img
                      src={product.image}
                      alt={`BumbleBee CeeS ${product.title}`}
                      className="w-full h-auto rounded-md"
                      data-testid={`img-product-${index}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none rounded-md" />
                  </div>

                  {/* BOT FEATURES label */}
                  <div className="flex items-center gap-3">
                    <div className={`h-px flex-1 ${isLime ? 'bg-lime-400/30' : 'bg-primary/30'}`} />
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-sm border ${isLime ? 'border-lime-400/50 bg-lime-400/10' : 'border-primary/50 bg-primary/10'}`}>
                      <Zap className={`w-3.5 h-3.5 ${accentColor}`} />
                      <span className={`font-heading text-xs font-bold ${accentColor} tracking-[0.25em] uppercase`}>BOT FEATURES</span>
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

                    {/* CURRENT SPECIAL banner */}
                    <div className={`mb-4 p-3 rounded-sm border-2 ${isLime ? 'border-lime-400/60 bg-lime-400/5 animate-dance-glow-lime' : 'border-primary/60 bg-primary/5 animate-dance-glow-yellow'} flex items-center justify-center gap-2`}>
                      <Tag className={`w-4 h-4 ${accentColor}`} />
                      <span className={`text-sm font-semibold ${accentColor} uppercase tracking-widest`}>
                        CURRENT SPECIAL BELOW
                      </span>
                    </div>

                    {/* Countdown boxes */}
                    {!discountExpired && (
                      <div className="mb-4">
                        <p className="text-center text-xs text-muted-foreground mb-2 uppercase tracking-widest">
                          Discount ends in
                        </p>
                        <div className="flex items-center justify-center gap-2">
                          <TimeBox value={timeLeft.days} label="Days" isLime={isLime} />
                          <span className={`text-lg font-bold ${accentColor} pb-3`}>:</span>
                          <TimeBox value={timeLeft.hours} label="Hrs" isLime={isLime} />
                          <span className={`text-lg font-bold ${accentColor} pb-3`}>:</span>
                          <TimeBox value={timeLeft.minutes} label="Mins" isLime={isLime} />
                          <span className={`text-lg font-bold ${accentColor} pb-3`}>:</span>
                          <TimeBox value={timeLeft.seconds} label="Secs" isLime={isLime} />
                        </div>
                      </div>
                    )}

                    {/* Discount code input */}
                    {!discountExpired && (
                      <div className={`mb-4 p-3 rounded-md border ${isLime ? 'border-lime-400/20 bg-lime-400/5' : 'border-primary/20 bg-primary/5'}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Ticket className={`w-4 h-4 ${accentColor}`} />
                          <span className={`text-xs font-semibold ${accentColor} uppercase tracking-wider`}>
                            Have a discount code?
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Input
                            placeholder="Enter code here..."
                            value={promoCodes[index]}
                            onChange={(e) => handlePromoCodeChange(index, e.target.value)}
                            className={`flex-1 bg-black/40 border-${isLime ? 'lime-400' : 'primary'}/30 text-white placeholder:text-gray-600 text-sm h-9`}
                            data-testid={`input-promo-${index}`}
                            onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo(index)}
                          />
                          <Button
                            size="sm"
                            className={`${isLime ? 'bg-lime-500 hover:bg-lime-400 text-black' : 'bg-primary hover:bg-primary/90 text-black'} font-bold h-9 px-3 text-xs`}
                            onClick={() => handleApplyPromo(index)}
                            data-testid={`button-apply-promo-${index}`}
                          >
                            Apply
                          </Button>
                        </div>
                        {promoApplied && (
                          <p className={`text-xs ${accentColor} mt-1.5 font-semibold`}>
                            ✓ Discount unlocked! Save {product.savings}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Price rows */}
                    <div className="space-y-2 mb-4">
                      {index === 0 && (
                        <p className={`text-xs font-bold ${accentColor} text-center uppercase tracking-tight mb-3`}>
                          ONCE-OFF PAYMENT · NO EXTRA HIDDEN FEES
                        </p>
                      )}
                      {/* International / USD price */}
                      <div className="flex items-center justify-between">
                        <span className="text-[#bfbfbf] text-sm">{product.priceLabel}</span>
                        {promoApplied ? (
                          <div className="flex items-center gap-2">
                            <span className="text-[#bfbfbf] line-through text-sm">{product.originalPrice}</span>
                            <span className={`font-bold text-sm ${accentColor}`}>{product.discountedUSD}</span>
                          </div>
                        ) : (
                          <span className="font-bold text-[#bfbfbf] text-sm">{product.originalPrice}</span>
                        )}
                      </div>
                      {/* Local ZAR price */}
                      <div className="flex items-center justify-between">
                        <span className="text-[#bfbfbf] text-sm">LOCAL PRICE :</span>
                        {promoApplied ? (
                          <div className="flex items-center gap-2">
                            <span className="text-[#bfbfbf] line-through text-sm">{product.price}</span>
                            <span className={`font-display text-2xl font-bold ${accentColor}`}>{product.discountedPrice}</span>
                          </div>
                        ) : (
                          <span className={`font-display text-2xl font-bold ${accentColor}`}>{product.price}</span>
                        )}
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
