import Navbar from "@/components/landing/navbar";
import Hero, { StatsStrip } from "@/components/landing/hero";
import DemoSection from "@/components/landing/demo-section";
import Features from "@/components/landing/features";
import Showcase from "@/components/landing/showcase";
import PrivacySection from "@/components/landing/privacy";
import PremiumSection from "@/components/landing/premium";
import Faq from "@/components/landing/faq";
import Cta from "@/components/landing/cta";
import Footer from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <StatsStrip />
        <DemoSection />
        <Features />
        <Showcase />
        <PrivacySection />
        <PremiumSection />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
