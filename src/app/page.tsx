import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { Hero } from "@/components/landing/Hero";
import { TechStack } from "@/components/landing/TechStack";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Stats } from "@/components/landing/Stats";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { CTASection } from "@/components/landing/CTASection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
      {/* Navigation Header */}
      <Header />

      {/* Main Landing Content */}
      <main className="flex-1">
        <Hero />
        <TechStack />
        <Features />
        <HowItWorks />
        <Stats />
        <Pricing />
        <FAQ />
        <CTASection />
      </main>

      {/* Startup Footer */}
      <Footer />
    </div>
  );
}
