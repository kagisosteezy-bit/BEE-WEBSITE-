import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, ArrowLeft, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { SiWhatsapp, SiBitcoincash, SiPaypal } from "react-icons/si";
import { FaDollarSign } from "react-icons/fa";

export default function InternationalPayment() {
  const { toast } = useToast();

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-primary/20 bg-card/30">
        <div className="container mx-auto px-4 py-4">
          <Link href="/">
            <Button variant="ghost" className="gap-2" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl font-bold text-primary mb-2">
              International Payment Details
            </h1>
            <p className="text-muted-foreground">
              Please make your payment using one of the payment methods below
            </p>
          </div>

          {/* USDT */}
          <Card className="p-6 mb-6 border-l-4 border-l-primary bg-card">
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <FaDollarSign className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-primary text-center">
                USDT (TRC20)
              </h2>
            </div>
            
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex-1 mr-4">
                  <p className="text-xs text-muted-foreground mb-1">Wallet Address</p>
                  <p className="font-mono text-sm font-bold text-foreground break-all">
                    TFhqjfqkphqZiasjAFY4GwXjqJZDC937Dq
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard("TFhqjfqkphqZiasjAFY4GwXjqJZDC937Dq", "USDT address")}
                  data-testid="button-copy-usdt-address"
                  className="flex-shrink-0 gap-2 font-bold"
                >
                  <Copy className="w-4 h-4" />
                  CLICK TO COPY
                </Button>
              </div>

              {/* Payment Proof Note */}
              <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/30">
                <p className="text-xs text-muted-foreground text-center">
                  PLEASE MAKE SURE YOU SEND PROOF OF PAYMENT AFTER PURCHASE SO WE CAN ADD U IMMEDIATELY
                </p>
              </div>
            </div>
          </Card>

          {/* BITCOIN */}
          <Card className="p-6 mb-6 border-l-4 border-l-primary bg-card">
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <SiBitcoincash className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-primary text-center">
                BITCOIN
              </h2>
            </div>
            
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex-1 mr-4">
                  <p className="text-xs text-muted-foreground mb-1">Wallet Address</p>
                  <p className="font-mono text-sm font-bold text-foreground break-all">
                    1DDYG6bAnwx7Aqty6tCfrj9uB6Hp9apBh9
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard("1DDYG6bAnwx7Aqty6tCfrj9uB6Hp9apBh9", "Bitcoin address")}
                  data-testid="button-copy-bitcoin-address"
                  className="flex-shrink-0 gap-2 font-bold"
                >
                  <Copy className="w-4 h-4" />
                  CLICK TO COPY
                </Button>
              </div>

              {/* Payment Proof Note */}
              <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/30">
                <p className="text-xs text-muted-foreground text-center">
                  PLEASE MAKE SURE YOU SEND PROOF OF PAYMENT AFTER PURCHASE SO WE CAN ADD U IMMEDIATELY
                </p>
              </div>
            </div>
          </Card>

          {/* PAYPAL */}
          <Card className="p-6 mb-8 border-l-4 border-l-primary bg-card">
            <div className="flex flex-col items-center mb-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <SiPaypal className="w-8 h-8 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-primary text-center">
                PAYPAL
              </h2>
            </div>
            
            <div className="space-y-4">
              {/* PayPal Link */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex-1 mr-4">
                  <p className="text-xs text-muted-foreground mb-1">PayPal Link</p>
                  <a 
                    href="http://paypal.me/KagisoMabula" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-bold text-primary hover:underline break-all"
                  >
                    paypal.me/KagisoMabula
                  </a>
                </div>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard("http://paypal.me/KagisoMabula", "PayPal link")}
                  data-testid="button-copy-paypal-link"
                  className="flex-shrink-0 gap-2 font-bold"
                >
                  <Copy className="w-4 h-4" />
                  CLICK TO COPY
                </Button>
              </div>

              {/* Payment Proof Note */}
              <div className="mt-4 p-4 bg-primary/10 rounded-lg border border-primary/30">
                <p className="text-xs text-muted-foreground text-center">
                  PLEASE MAKE SURE YOU SEND PROOF OF PAYMENT AFTER PURCHASE SO WE CAN ADD U IMMEDIATELY
                </p>
              </div>
            </div>
          </Card>

          {/* Contact Section */}
          <div className="space-y-4 text-center max-w-md mx-auto">
            <h3 className="font-heading text-xl font-bold text-primary uppercase">Receive Package</h3>
            
            <Button
              size="lg"
              className="w-full font-semibold gap-2 bg-[#f59e0b] hover:bg-[#d97706] text-black"
              onClick={() => window.open('https://t.me/KagisoSteezy', '_blank')}
              data-testid="button-receive-package-telegram"
            >
              <Send className="w-5 h-5 text-black" />
              CONTACT TELEGRAM
            </Button>

            <div className="flex items-center gap-4 py-1">
              <div className="h-px flex-1 bg-primary/20"></div>
              <span className="text-xs font-bold text-primary/50 uppercase tracking-widest">OR</span>
              <div className="h-px flex-1 bg-primary/20"></div>
            </div>

            <Button
              size="lg"
              className="w-full font-semibold gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => window.open('https://wa.me/message/BWXKGU3J7U65K1', '_blank')}
              data-testid="button-receive-package-whatsapp"
            >
              <SiWhatsapp className="w-5 h-5" />
              CONTACT WHATSAPP
            </Button>
            
            <p className="text-sm text-muted-foreground mt-3">
              Click above to contact us after making payment With Proof Of Payment (We Accept PDFs / ScreenShot)
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
