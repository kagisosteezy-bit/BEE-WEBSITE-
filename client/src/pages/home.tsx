import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import Features from "@/components/Features";
import FAQ from "@/components/FAQ";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import BrokerAd from "@/components/BrokerAd";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <ProductShowcase />
      <FAQ />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Footer />
      <BrokerAd />
    </div>
  );
}
