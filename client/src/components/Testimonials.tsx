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
  const traderResults = [
    { image: image1, caption: "This BOT is too much 🔥🔥🙏" },
    { image: image2, caption: "Gold 🔥🙌 - The bot is too much" },
    { image: image3, caption: "Matthew 18:20 with BumbleBee 🐝" },
    { image: image4, caption: "Bee 🐝 strikes again 😢" },
    { image: image5, caption: "Trading Results & Withdrawals" },
    { image: image6, caption: "Life after using Bumble Bee 🤑🤣🤣🔥" },
    { image: image7, caption: "Payment Notifications" },
    { image: image8, caption: "Trading Performance" },
    { image: image9, caption: "New version 🔥 - Live Trading" },
    { image: image10, caption: "Bumblebee cees 🔥 it on fire bafe2" },
    { image: image11, caption: "Let's Bumblebee the Market 🙏🔥" },
    { image: image12, caption: "Withdrawal Success" }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#070707] hex-pattern">
      {/* Top and bottom accent lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-2 border border-primary/40 rounded-sm bg-primary/5 mb-4">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary">
              What Traders Say
            </h2>
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
          </div>
          <p className="text-[#bfbfbf] text-lg max-w-2xl mx-auto">
            Real results from real traders in our community
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-7xl mx-auto">
          {traderResults.map((result, index) => (
            <div
              key={index}
              className="group relative rounded-lg"
              data-testid={`trader-result-${index}`}
            >
              {/* Corner frames */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary/50 z-10 group-hover:border-primary transition-colors duration-300" />
              <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary/50 z-10 group-hover:border-primary transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary/50 z-10 group-hover:border-primary transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary/50 z-10 group-hover:border-primary transition-colors duration-300" />

              <div className="overflow-hidden rounded-lg border border-primary/15 group-hover:border-primary/40 transition-all duration-300 bg-[#0b0b0b]"
                style={{ boxShadow: '0 0 0 rgba(255,195,0,0)', transition: 'box-shadow 0.3s ease' }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(255,195,0,0.12)')}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 rgba(255,195,0,0)')}
              >
                <div className="relative aspect-[9/16]">
                  <img
                    src={result.image}
                    alt={result.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
                    <p className="text-white text-sm font-medium line-clamp-2">{result.caption}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <div className="inline-block relative">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/60" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/60" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/60" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/60" />
            <div className="px-10 py-8">
              <h3 className="font-display text-3xl font-bold text-primary mb-3">
                More Like This?
              </h3>
              <p className="text-[#bfbfbf] text-lg mb-6">
                Join our community of successful traders today
              </p>
              <Button
                className="px-10 py-5 font-bold text-base bg-primary text-primary-foreground hover:bg-primary/90 neon-card-yellow"
                data-testid="button-join-community"
                onClick={() => window.open('https://t.me/MASSrsik8xur9AM', '_blank')}
              >
                Click Here
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/4 left-0 w-80 h-80 bg-primary/4 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/4 rounded-full blur-3xl -z-10" />
    </section>
  );
}
