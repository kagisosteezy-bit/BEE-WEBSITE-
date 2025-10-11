import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import image1 from "@assets/WhatsApp Image 2025-10-11 at 14.24.34_bd17e5ac_1760185911124.jpg";
import image2 from "@assets/WhatsApp Image 2025-10-11 at 14.24.35_b0465ea7_1760185911123.jpg";
import image3 from "@assets/WhatsApp Image 2025-10-11 at 14.24.33_5a7fed31_1760185911129.jpg";
import image4 from "@assets/WhatsApp Image 2025-10-11 at 14.24.31_64c8b504_1760185911133.jpg";
import image5 from "@assets/WhatsApp Image 2025-10-11 at 14.24.35_a1b85c88_1760185911122.jpg";
import image6 from "@assets/WhatsApp Image 2025-10-11 at 14.24.31_5cae8b1f_1760185911135.jpg";
import image7 from "@assets/WhatsApp Image 2025-10-11 at 14.24.32_60fbd527_1760185911124.jpg";
import image8 from "@assets/WhatsApp Image 2025-10-11 at 14.24.32_88e6e531_1760185911126.jpg";
import image9 from "@assets/WhatsApp Image 2025-10-11 at 14.24.34_cb916785_1760185911122.jpg";
import image10 from "@assets/WhatsApp Image 2025-10-11 at 14.24.33_199e2806_1760185911130.jpg";
import image11 from "@assets/WhatsApp Image 2025-10-11 at 14.24.31_33632c9e_1760185911134.jpg";
import image12 from "@assets/WhatsApp Image 2025-10-11 at 14.24.32_38b5863c_1760185911134.jpg";

export default function Testimonials() {
  // Real WhatsApp screenshots from actual BumbleBee CeeS traders
  const traderResults = [
    {
      image: image1,
      caption: "This BOT is too much 🔥🔥🙏"
    },
    {
      image: image2,
      caption: "Gold 🔥🙌 - The bot is too much"
    },
    {
      image: image3,
      caption: "Matthew 18:20 with BumbleBee 🐝"
    },
    {
      image: image4,
      caption: "Bee 🐝 strikes again 😢"
    },
    {
      image: image5,
      caption: "Trading Results & Withdrawals"
    },
    {
      image: image6,
      caption: "Life after using Bumble Bee 🤑🤣🤣🔥"
    },
    {
      image: image7,
      caption: "Payment Notifications"
    },
    {
      image: image8,
      caption: "Trading Performance"
    },
    {
      image: image9,
      caption: "New version 🔥 - Live Trading"
    },
    {
      image: image10,
      caption: "Bumblebee cees 🔥 it on fire bafe2"
    },
    {
      image: image11,
      caption: "Let's Bumblebee the Market 🙏🔥"
    },
    {
      image: image12,
      caption: "Withdrawal Success"
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-card/20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
            What Traders Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real results from real traders in our community
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {traderResults.map((result, index) => (
            <Card 
              key={index}
              className="overflow-hidden border border-primary/20 bg-card/50 hover-elevate transition-all duration-300 group"
              data-testid={`trader-result-${index}`}
            >
              <div className="relative aspect-[9/16]">
                <img 
                  src={result.image} 
                  alt={result.caption}
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradient for caption visibility */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                  <p className="text-white text-sm font-medium line-clamp-2">
                    {result.caption}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h3 className="font-display text-3xl font-bold text-primary mb-4">
            More Like This?
          </h3>
          <p className="text-muted-foreground text-lg mb-6">
            Join our community of successful traders today
          </p>
          <Button 
            className="px-8"
            data-testid="button-join-community"
            onClick={() => window.open('https://t.me/MASSrsik8xur9AM', '_blank')}
          >
            Click Here
          </Button>
        </div>
      </div>

      {/* Background Effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
}
