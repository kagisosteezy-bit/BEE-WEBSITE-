import exoMarketsImage from "@assets/WhatsApp Image 2025-11-11 at 09.35.02_491e005e_1762872306783.jpg";

export default function BrokerAd() {
  return (
    <a
      href="https://live.exomarkets.co.za/signup/bfWFN4Lp"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      data-testid="link-broker-ad"
    >
      <div className="relative">
        {/* Pulsing Ring Animation */}
        <div className="absolute inset-0 rounded-lg bg-primary/20 animate-ping" />
        
        {/* Main Ad Container */}
        <div className="relative bg-card border-2 border-primary rounded-lg shadow-2xl overflow-visible hover:scale-110 transition-transform duration-300 animate-bounce-slow">
          <img 
            src={exoMarketsImage} 
            alt="EXO Markets - Recommended Broker" 
            className="w-48 h-auto block rounded-lg"
            data-testid="img-broker-ad"
          />
          
          {/* Badge - Positioned on top center */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-xs font-bold shadow-lg whitespace-nowrap border-2 border-background">
            RECOMMENDED BROKER
          </div>
        </div>
      </div>
    </a>
  );
}
