import { DemoGallery } from "@/components/landing/demo-gallery";
import { Faq } from "@/components/landing/faq";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { LandingFooter } from "@/components/landing/landing-footer";
import { PartnerCta } from "@/components/landing/partner-cta";
import { Pricing } from "@/components/landing/pricing";
import { SiteHeader } from "@/components/landing/site-header";
import { WhyGod } from "@/components/landing/why-god";

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <DemoGallery />
        <WhyGod />
        <Pricing />
        <Faq />
        <PartnerCta />
      </main>
      <LandingFooter />
    </div>
  );
}
