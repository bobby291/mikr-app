import HeroSection from "@/components/home/hero-section";
import MarketSection from "@/components/home/market-section";
import IntroSection from "@/components/home/intro-section";
import XRPLSection from "@/components/home/xrpl-section";
import PortfolioSection from "@/components/home/portfolio-section";
import SecuritySection from "@/components/home/security-section";
import InsightsSection from "@/components/home/insights-section";
import NewsSection from "@/components/home/news-section";
import WhySection from "@/components/home/why-section";
import EducationSection from "@/components/home/education-section";
import FinalCTASection from "@/components/home/final-cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarketSection />
      <IntroSection />
      <XRPLSection />
      <PortfolioSection />
      <SecuritySection />
      <InsightsSection />
      <NewsSection />
      <WhySection />
      <EducationSection />
      <FinalCTASection />

    </>
  );
}