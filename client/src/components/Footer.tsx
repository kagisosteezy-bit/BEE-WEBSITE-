import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiTelegram, SiX, SiDiscord } from "react-icons/si";
import { Mail } from "lucide-react";

export default function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription triggered');
  };

  return (
    <footer className="relative overflow-hidden bg-card/30 border-t border-primary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-orbitron text-2xl font-bold text-primary mb-4">
              BumbleBee CeeS
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Advanced AI-powered trading robot for mobile and laptop. Trade smarter with automated precision.
            </p>
            <div className="flex gap-3">
              <Button 
                size="icon" 
                variant="outline"
                data-testid="button-social-telegram"
                onClick={() => console.log('Telegram clicked')}
              >
                <SiTelegram className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="outline"
                data-testid="button-social-x"
                onClick={() => console.log('X clicked')}
              >
                <SiX className="w-5 h-5" />
              </Button>
              <Button 
                size="icon" 
                variant="outline"
                data-testid="button-social-discord"
                onClick={() => console.log('Discord clicked')}
              >
                <SiDiscord className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-orbitron font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-orbitron font-semibold text-foreground mb-4">Stay Updated</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Get the latest updates and trading tips
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-background/50"
                data-testid="input-newsletter-email"
              />
              <Button 
                type="submit" 
                className="w-full"
                data-testid="button-subscribe"
              >
                <Mail className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © 2025 BumbleBee CeeS. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
    </footer>
  );
}
