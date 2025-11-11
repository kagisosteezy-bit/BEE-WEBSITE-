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
        <div className="relative bg-card border-2 border-primary rounded-lg shadow-2xl overflow-hidden hover:scale-110 transition-transform duration-300 animate-bounce-slow">
          <img 
            src={exoMarketsImage} 
            alt="EXO Markets - Recommended Broker" 
            className="w-48 h-auto block"
            data-testid="img-broker-ad"
          />
          
          {/* Badge */}
          <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded-md text-xs font-bold shadow-lg">
            RECOMMENDED
          </div>
        </div>
      </div>
    </a>
  );
}
