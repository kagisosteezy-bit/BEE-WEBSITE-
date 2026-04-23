import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Does BumblebeeCeeS have extra hidden fees? Or is it a lifetime service?",
    answer: "PC Trading Bot is LIFETIME — no extra fees ever. Mobile VPS Bot requires $15 per month to keep your trading bot running on your Android/iOS. That's the key difference: PC (Lifetime, no extra fees) vs Mobile VPS Bot ($15/month). Note: your Mobile VPS Bot is still accessible on your PC at any time without any fees.",
  },
  {
    question: "For Mobile VPS, which app does it use?",
    answer: "For the Mobile version we came up with a solution to use a VPS instead of using those colourful apps people have been complaining about. We choose every service to be run on a specific system created by us. This avoids high fees, bots not working, complaints, and extra charges for apps that even fail to work.",
  },
  {
    question: "What is the minimum deposit?",
    answer: "Depends on your broker's minimum deposit requirements.",
  },
  {
    question: "Is it locked to one broker?",
    answer: "Works on any broker.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-20 bg-background" id="faq">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-base">
            Everything you need to know before getting started.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-primary/20 rounded-lg overflow-hidden"
              data-testid={`faq-item-${i}`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left bg-card/40 hover:bg-card/70 transition-colors"
                onClick={() => toggle(i)}
                data-testid={`faq-toggle-${i}`}
              >
                <span className="font-semibold text-foreground text-sm md:text-base pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === i && (
                <div className="px-6 py-4 bg-card/20 border-t border-primary/10">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
