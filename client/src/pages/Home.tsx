import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import QuickLinks from "@/components/QuickLinks";
import InnovationProcess from "@/components/InnovationProcess";
import AboutSection from "@/components/AboutSection";
import MentorSection from "@/components/MentorSection";
import RegistrationSection from "@/components/RegistrationSection";
import Footer from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Theme Toggle - Fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        <HeroSection />
        <QuickLinks />
        <AboutSection />
        <InnovationProcess />
        {/* <MentorSection />
        */}
        <RegistrationSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}