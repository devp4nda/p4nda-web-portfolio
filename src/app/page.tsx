import { AboutCredentialsSection } from "@/components/sections/AboutCredentialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FlagshipWorkSection } from "@/components/sections/FlagshipWorkSection";
import { FocusPillarsSection } from "@/components/sections/FocusPillarsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowIWorkSection } from "@/components/sections/HowIWorkSection";
import { SupportingShelfSection } from "@/components/sections/SupportingShelfSection";

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <FocusPillarsSection />
      <FlagshipWorkSection />
      <SupportingShelfSection />
      <HowIWorkSection />
      <AboutCredentialsSection />
      <ContactSection />
    </main>
  );
}
