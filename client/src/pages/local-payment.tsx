import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, ArrowLeft, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { SiWhatsapp } from "react-icons/si";
import capitecLogo from "@assets/capitec-logo.webp";
import fnbLogo from "@assets/fnb-logo.webp";

export default function LocalPayment() {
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
              Local Payment Details
            </h1>
            <p className="text-muted-foreground">
              Please make your payment to one of the bank accounts below
            </p>
          </div>

          {/* Capitec Bank */}
          <Card className="p-6 mb-6 border-l-4 border-l-primary bg-card">
            <div className="flex flex-col items-center mb-6">
              <div className="w-full max-w-[200px] mb-3">
                <img 
                  src={capitecLogo} 
                  alt="Capitec Bank" 
                  className="w-full h-auto rounded-lg"
                  width={400}
                  height={200}
                  fetchpriority="high"
                />
              </div>
              <h2 className="font-heading text-2xl font-bold text-primary text-center uppercase">
                CAPITEC BANK
              </h2>
            </div>
            
            <div className="space-y-4">
              {/* Account Number */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Account Number</p>
                  <p className="font-mono text-lg font-bold text-foreground">2062428428</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard("2062428428", "Account number")}
                  data-testid="button-copy-capitec-account"
                  className="gap-2 font-bold"
                >
                  <Copy className="w-4 h-4" />
                  CLICK TO COPY
                </Button>
              </div>

              {/* Cell Number */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Cell Number</p>
                  <p className="font-mono text-lg font-bold text-foreground">0751744059</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard("0751744059", "Cell number")}
                  data-testid="button-copy-capitec-cell"
                  className="gap-2 font-bold"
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

          {/* FNB Bank */}
          <Card className="p-6 mb-8 border-l-4 border-l-primary bg-card">
            <div className="flex flex-col items-center mb-6">
              <div className="w-full max-w-[200px] mb-3">
                <img 
                  src={fnbLogo} 
                  alt="FNB Bank" 
                  className="w-full h-auto rounded-lg"
                  width={400}
                  height={200}
                  fetchpriority="high"
                />
              </div>
              <h2 className="font-heading text-2xl font-bold text-primary text-center uppercase">
                FNB BANK
              </h2>
            </div>
            
            <div className="space-y-4">
              {/* Account Number */}
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Account Number</p>
                  <p className="font-mono text-lg font-bold text-foreground">63076921410</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard("63076921410", "Account number")}
                  data-testid="button-copy-fnb-account"
                  className="gap-2 font-bold"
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
