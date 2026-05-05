import { HeroSection } from "@/components/sections/hero";
import { ProblemSection } from "@/components/sections/problem";
import { HowItWorksSection } from "@/components/sections/how-it-works";
import { WhyFremSection } from "@/components/sections/why-frem";
import { AudiencesSection } from "@/components/sections/audiences";
import { FaqSection } from "@/components/sections/faq";
import { WaitlistSection } from "@/components/sections/waitlist";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <WhyFremSection />
      <AudiencesSection />
      <FaqSection />
      <WaitlistSection />
    </>
  );
}
