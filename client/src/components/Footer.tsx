import { Button } from "@/components/ui/button";
import { SiTelegram } from "react-icons/si";
import { Link } from "wouter";

export default function Footer() {

  return (
    <footer className="relative overflow-hidden bg-card/30 border-t border-primary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold text-primary mb-4">
              BumbleBee CeeS
            </h3>
            <div className="flex gap-3 mt-6">
              <Button 
                size="icon" 
                variant="outline"
                data-testid="button-social-telegram"
                onClick={() => window.open('https://t.me/MASSrsik8xur9AM', '_blank')}
              >
                <SiTelegram className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Quick Links</h4>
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
                <a 
                  href="https://wa.me/27792620133" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Support & Contact
                </a>
              </li>
              <li>
                <Link
                  href="/terms"
                  data-testid="link-terms"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Join Telegram */}
          <div>
            <h4 className="font-heading font-semibold text-foreground mb-4">Stay Updated</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Get the latest updates and trading tips
            </p>
            <Button 
              className="w-full"
              data-testid="button-join-telegram"
              onClick={() => window.open('https://t.me/MASSrsik8xur9AM', '_blank')}
            >
              <SiTelegram className="w-4 h-4 mr-2" />
              Click Here
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary/20">
          <p className="text-muted-foreground text-sm max-w-4xl mx-auto mb-6 italic leading-relaxed text-center">
            <span className="font-bold text-primary not-italic">Disclaimer :</span><br />
            Forex trading provides access to global financial markets and potential opportunities. As with any form of trading, there is an element of risk, and results can vary depending on market conditions and individual decisions. We encourage traders to stay informed, manage risk carefully, and trade at a level that suits their experience. Past performance does not guarantee future results.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © 2025 BumbleBee CeeS. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
    </footer>
  );
}
