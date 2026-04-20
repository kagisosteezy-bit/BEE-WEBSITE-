import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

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
    <div className="min-h-screen bg-[#070707] text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">

        <Link href="/" data-testid="link-back-home">
          <span className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-10 cursor-pointer text-sm">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </span>
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Terms &amp; Conditions</h1>
          <p className="text-gray-500 text-sm">Last updated: 2025</p>
        </div>

        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.number} data-testid={`section-terms-${section.number}`}>
              <h2 className="text-base font-bold text-white mb-3">
                {section.number}. {section.title}
              </h2>

              <div className="space-y-3">
                {section.paragraphs?.map((p, i) => (
                  <p key={i} className="text-gray-400 leading-relaxed text-sm">
                    {p}
                  </p>
                ))}

                {section.bullets &&
                  Object.entries(section.bullets).map(([heading, items]) => (
                    <div key={heading} className="mt-2">
                      <p className="text-gray-300 text-sm mb-1">{heading}</p>
                      <ul className="space-y-1 pl-4">
                        {items.map((item, i) => (
                          <li key={i} className="text-gray-400 text-sm list-disc list-inside">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}

                {section.singleBullets && (
                  <ul className="space-y-1 pl-4">
                    {section.singleBullets.map((item, i) => (
                      <li key={i} className="text-gray-400 text-sm list-disc list-inside">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.footer && (
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {section.footer}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 text-gray-600 text-xs pb-8">
          © 2025 BumbleBee CeeS. All rights reserved.
        </div>
      </div>
    </div>
  );
}
