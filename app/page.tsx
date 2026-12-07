import { AboutSection } from "@/components/about-section";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { MotionProvider } from "@/components/motion-provider";
import { Navbar } from "@/components/navbar";
import { WorkSection } from "@/components/work-section";

export default function HomePage() {
  return (
    <MotionProvider>
      <div className="relative flex min-h-screen flex-col bg-[#07070b] text-zinc-100">
        {/* Accessible skip link for keyboard and screen-reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:border focus:border-violet-400 focus:bg-[#0d0d16] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Subtle background grid texture & restrained violet/indigo ambient glows */}
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="bg-grid-pattern absolute inset-0" />
          <div className="absolute -top-44 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-violet-600/[0.1] blur-[140px]" />
          <div className="absolute top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-indigo-600/[0.09] blur-[140px]" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            <HeroSection />
            <AboutSection />
            <WorkSection />
            <ExperienceSection />
            <CapabilitiesSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </MotionProvider>
  );
}
