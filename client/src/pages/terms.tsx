import { Link } from "wouter";
import { ArrowLeft, Shield } from "lucide-react";

const sections = [
  {
    number: "1",
    title: "ACCEPTANCE OF TERMS",
    paragraphs: [
      `By accessing, purchasing, downloading, installing, or otherwise using any products, services, software, tools, or digital systems provided by Bumblebeecees ("the Company," "we," "us," or "our"), you ("the User," "Client," or "Customer") acknowledge that you have read, understood, and agreed to be legally bound by these Terms and Conditions in their entirety.`,
      `Your continued use of any Bumblebeecees product constitutes ongoing acceptance of these Terms, including any future updates, amendments, or modifications, whether or not explicitly communicated to you.`,
    ],
  },
  {
    number: "2",
    title: "PRODUCT DESCRIPTION AND NATURE OF SERVICES",
    paragraphs: [
      `Bumblebeecees provides digital products and services, including but not limited to algorithmic systems, automation tools, software integrations, and related digital assets (collectively referred to as "Products").`,
    ],
    bullets: {
      "All Products:": [
        "Are delivered electronically",
        "Are intangible in nature",
        "Cannot be physically returned",
        "May require third-party platforms, software, or services to function",
      ],
      "The Company does not guarantee:": [
        "Profitability",
        "Performance consistency",
        "Compatibility with all environments",
        "Continuous uptime or error-free operation",
      ],
    },
    footer: `All Products are provided strictly on an "as-is" and "as-available" basis.`,
  },
  {
    number: "3",
    title: "USER ACKNOWLEDGEMENT AND RISK DISCLOSURE",
    paragraphs: [
      `By purchasing and using our Products, you expressly acknowledge and agree that:`,
    ],
    singleBullets: [
      "You understand the risks associated with financial markets and automated systems",
      "You are solely responsible for any decisions made using our Products",
      "Past performance does not guarantee future results",
      "You accept full responsibility for any financial losses, damages, or liabilities incurred",
    ],
    footer: `You further agree that Bumblebeecees shall not be held liable for any direct, indirect, incidental, or consequential damages arising from the use or misuse of the Product.`,
  },
  {
    number: "4",
    title: "PAYMENT TERMS",
    paragraphs: [
      `All payments must be made in full prior to receiving access to any Product.`,
      `You agree that:`,
    ],
    singleBullets: [
      "All sales are considered final unless stated otherwise in the refund policy",
      "Pricing may change at any time without prior notice",
      "Failure to complete payment will result in denial of access",
    ],
    footer: `The Company reserves the right to refuse or cancel any order at its sole discretion.`,
  },
  {
    number: "5",
    title: "REFUND POLICY",
    paragraphs: [
      `Due to the digital and non-returnable nature of our Products, Bumblebeecees enforces a strict refund policy.`,
    ],
    singleBullets: [
      "Refund requests will only be considered if submitted within 4 (four) days from the date of purchase",
      "Any request made after the 4-day period will be automatically declined",
      "No exceptions will be made beyond this timeframe, regardless of usage, dissatisfaction, or performance concerns",
    ],
    footer: `By completing your purchase, you explicitly agree to this refund policy and waive any right to dispute it outside the stated conditions.`,
  },
  {
    number: "6",
    title: "LICENSE AND USAGE RESTRICTIONS",
    paragraphs: [
      `Upon purchase, you are granted a limited, non-exclusive, non-transferable license to use the Product.`,
      `You are strictly prohibited from:`,
    ],
    singleBullets: [
      "Reselling, sublicensing, or redistributing the Product",
      "Sharing login credentials or access with third parties",
      "Modifying, reverse engineering, or decompiling the software",
      "Using the Product for unlawful or unauthorized purposes",
    ],
    footer: `Any violation may result in immediate termination of access without notice and without eligibility for a refund.`,
  },
  {
    number: "7",
    title: "INTELLECTUAL PROPERTY RIGHTS",
    paragraphs: [
      `All content, software, systems, branding, and materials provided by Bumblebeecees remain the exclusive property of the Company.`,
      `You acknowledge that:`,
    ],
    singleBullets: [
      "No ownership rights are transferred to you",
      "Unauthorized use may result in legal action",
      "All rights not expressly granted are reserved",
    ],
  },
  {
    number: "8",
    title: "LIMITATION OF LIABILITY",
    paragraphs: [
      `To the fullest extent permitted by law, Bumblebeecees shall not be liable for:`,
    ],
    singleBullets: [
      "Financial losses or trading losses",
      "Technical malfunctions or interruptions",
      "Third-party service failures (e.g., brokers, platforms, APIs)",
      "Loss of data, profits, or business opportunities",
    ],
    footer: `Your use of the Product is entirely at your own risk.`,
  },
  {
    number: "9",
    title: "TERMINATION OF ACCESS",
    paragraphs: [`The Company reserves the right to:`],
    singleBullets: [
      "Suspend or terminate your access at any time",
      "Restrict usage without prior notice",
      "Enforce penalties for violations of these Terms",
    ],
    footer: `Termination may occur without refund if any breach is detected.`,
  },
  {
    number: "10",
    title: "MODIFICATIONS TO TERMS",
    paragraphs: [
      `We reserve the right to update, modify, or replace any part of these Terms at our sole discretion.`,
      `It is your responsibility to review these Terms periodically. Continued use of the Product following any changes constitutes acceptance of those changes.`,
    ],
  },
  {
    number: "11",
    title: "GOVERNING LAW",
    paragraphs: [
      `These Terms shall be governed and interpreted in accordance with applicable laws. Any disputes arising shall be subject to the exclusive jurisdiction of the relevant courts.`,
    ],
  },
];

export default function Terms() {
  return (
    <div className="min-h-screen bg-[#070707] text-foreground">
      <div className="container mx-auto px-4 py-12 max-w-4xl">

        <Link href="/" data-testid="link-back-home">
          <span className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-10 cursor-pointer text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </span>
        </Link>

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 bg-primary/10 border border-primary/30 rounded-full px-5 py-2 mb-6">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-semibold tracking-widest uppercase">Legal</span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-muted-foreground text-sm">
            Last updated: 2025 &mdash; Please read these terms carefully before using our products.
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section) => (
            <div
              key={section.number}
              className="relative bg-[#0b0b0b] border border-primary/15 rounded-xl p-6 md:p-8 overflow-hidden"
              data-testid={`section-terms-${section.number}`}
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary/60 via-primary/20 to-transparent rounded-l-xl" />

              <div className="flex items-start gap-4 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold text-sm">
                  {section.number}
                </span>
                <h2 className="text-lg md:text-xl font-bold text-primary tracking-wide leading-tight pt-1">
                  {section.title}
                </h2>
              </div>

              <div className="pl-12 space-y-3">
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {p}
                  </p>
                ))}

                {section.bullets &&
                  Object.entries(section.bullets).map(([heading, items]) => (
                    <div key={heading} className="mt-3">
                      <p className="text-white font-semibold text-sm mb-2">{heading}</p>
                      <ul className="space-y-1.5">
                        {items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                {section.singleBullets && (
                  <ul className="space-y-1.5 mt-2">
                    {section.singleBullets.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.footer && (
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base mt-3 border-t border-primary/10 pt-3">
                    {section.footer}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center text-muted-foreground text-xs pb-8">
          © 2025 BumbleBee CeeS. All rights reserved.
        </div>
      </div>
    </div>
  );
}
