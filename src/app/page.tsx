import ParallaxHero from "@/components/parallax-hero";
import IgxSearch from "@/components/igx-search";
import PortfolioGrid from "@/components/portfolio-grid";
import ServicesGrid from "@/components/services-grid";
import VerticalIntegration from "@/components/vertical-integration";
import ProjectsSection from "@/components/projects-section";
import LegacySection from "@/components/legacy-section";
import LeadershipSection from "@/components/leadership-section";
import PartnersSection from "@/components/partners-section";
import FaqSection from "@/components/faq-section";
import FooterSection from "@/components/footer-section";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-navy font-sans">
      <Navbar />
      <ParallaxHero />

      {/* 2. Property Search */}
      <IgxSearch />

      {/* 3. The Portfolio */}
      <PortfolioGrid />

      {/* 4. Core Services & Brokerage */}
      <ServicesGrid />

      {/* 5. Vertical Integration Pipeline */}
      <VerticalIntegration />

      {/* 6. Iconic Projects & Track Record */}
      <ProjectsSection />

      {/* 7. The Legacy & Growth */}
      <LegacySection />

      {/* 8. Leadership */}
      <LeadershipSection />

      {/* 9. Partners & Ecosystem */}
      <PartnersSection />

      {/* 10. FAQ */}
      <FaqSection />

      {/* 11. Footer */}
      <FooterSection />
    </main>
  );
}
