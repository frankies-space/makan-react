import { LanguageProvider } from "@/components/language-provider";
import { SiteHeader } from "@/components/landing/site-header";
import { HeroSection } from "@/components/landing/hero-section";
import { AboutSection } from "@/components/landing/about-section";
import { ServicesSection } from "@/components/landing/services-section";
import { MissionVisionSection } from "@/components/landing/mission-vision-section";
import { QualitySection } from "@/components/landing/quality-section";
import { AudienceSection } from "@/components/landing/audience-section";
import { SectorsSection } from "@/components/landing/sectors-section";
import { DatacentersSection } from "@/components/landing/datacenters-section";
import { ContactSection } from "@/components/landing/contact-section";
import { SiteFooter } from "@/components/landing/site-footer";

export default function App() {
  return (
    <LanguageProvider>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <MissionVisionSection />
        <QualitySection />
        <AudienceSection />
        <SectorsSection />
        <DatacentersSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </LanguageProvider>
  );
}
