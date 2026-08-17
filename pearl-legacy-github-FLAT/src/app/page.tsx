import Hero from "@/components/sections/Hero";
import ServicesSection from "@/components/sections/ServicesSection";
import WhyChoose from "@/components/sections/WhyChoose";
import WhatToExpect from "@/components/sections/WhatToExpect";
import MeetFounder from "@/components/sections/MeetFounder";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <WhyChoose />
      <WhatToExpect />
      <MeetFounder />
      <CTASection
        title="Ready to Build Something That Lasts?"
        body="Whether you're planning a full home renovation, a custom addition, a basement transformation, or simply exploring ideas for your next project, we'd be honored to be part of the journey. At Pearl Legacy, every project starts with a conversation. No pressure. No obligations. Just an opportunity to discuss your ideas, understand your goals, and explore the best path forward for your home. Because great projects begin long before construction starts. They begin with trust, communication, and a shared vision."
      />
    </>
  );
}
