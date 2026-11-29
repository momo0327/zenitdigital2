"use client";

import ZeniaShell from "@/zenia/ZeniaShell";
import {
  HeroTitle,
  Cases,
  Process,
  Portal,
  PortalActions,
} from "@/zenia/components/Sections";
import ServicesSection from "@/zenia/components/ServicesSection";
import HeroCarousel from "@/zenia/components/HeroCarousel";
import Statement from "@/zenia/components/Statement";
// Hidden for now; uncomment this and the <Testimonials> block below to restore.
// import Testimonials from "@/zenia/components/Testimonials";

export default function ZeniaHome() {
  return (
    <ZeniaShell>
      {({ openContact, openProject, reducedMotion, menuOpen, dialog }) => (
        <>
          <HeroTitle />
          <HeroCarousel
            onProject={openProject}
            reducedMotion={reducedMotion}
            blocked={menuOpen || !!dialog}
          />
          <Statement reducedMotion={reducedMotion} />
          <Cases onProject={openProject} />
          <ServicesSection />
          {/* <Testimonials
            reducedMotion={reducedMotion}
            blocked={menuOpen || !!dialog}
          /> */}
          <Process />
          <Portal onContact={openContact} />
          <PortalActions onContact={openContact} />
        </>
      )}
    </ZeniaShell>
  );
}
