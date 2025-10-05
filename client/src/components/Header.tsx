import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Clock, MapPin, Facebook, Linkedin, Instagram, Mail, LogIn, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import logoImage from "@assets/it logo 21_1759458870828.png";
import logoWhite from "@assets/white _1759543961316.png";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || "#home");
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || "#home");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const getPortalLink = () => {
    if (!user) return null;
    if (user.role === "admin") return "/admin";
    if (user.role === "mentor") return "/mentor";
    if (user.role === "student") return "/student";
    return null;
  };

  return (
    <header className="w-full bg-background sticky top-0 z-50">
      {/* Top Bar - Desktop Only */}
      <div className="hidden md:block bg-primary text-white">
        <div className="max-w-7xl mx-auto px-12 py-2">
          <div className="flex items-center justify-between text-sm">
            {/* Left - Contact Info */}
            <div className="flex items-center gap-6">
              <a href="mailto:info@inventingtoday.com" className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <Mail className="h-4 w-4" />
                <span>info@inventingtoday.com</span>
              </a>
              <a href="tel:+254712345678" className="flex items-center gap-2 hover:text-white/80 transition-colors">
                <Phone className="h-4 w-4" />
                <span>+254 712 345 678</span>
              </a>
            </div>

            {/* Right - Quick Links and CTA */}
            <div className="flex items-center gap-6">
              {isAuthenticated && getPortalLink() && (
                <a href={getPortalLink() || "#"} className="hover:text-white/80 transition-colors">
                  My Portal
                </a>
              )}
              {isAuthenticated ? (
                <Button 
                  onClick={() => window.location.href = "/api/logout"}
                  variant="secondary"
                  size="sm"
                  className="font-semibold"
                  data-testid="button-logout-top"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Log Out
                </Button>
              ) : (
                <>
                  <Button 
                    onClick={() => window.location.href = "/student"}
                    variant="outline"
                    size="sm"
                    className="font-semibold text-white"
                    data-testid="button-restore-student-portal"
                  >
                    Restore Student Portal
                  </Button>
                  <Button 
                    onClick={() => window.location.href = "/mentor"}
                    variant="outline"
                    size="sm"
                    className="font-semibold text-white"
                    data-testid="button-mentor-portal"
                  >
                    Mentor Portal
                  </Button>
                  <Button 
                    onClick={() => setLocation("/register")}
                    variant="secondary"
                    size="sm"
                    className="font-semibold"
                    data-testid="button-register-now"
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    Register Now
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header - Logo and Navigation */}
      <div className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-12">
          {/* Desktop */}
          <div className="hidden md:flex items-center justify-between py-4">
            {/* Logo */}
            <div>
              <img 
                src={logoImage} 
                alt="Inventing Today with Morris Mbetsa" 
                className="h-[60px] w-auto dark:hidden"
                data-testid="img-logo"
              />
              <img 
                src={logoWhite} 
                alt="Inventing Today with Morris Mbetsa" 
                className="h-[60px] w-auto hidden dark:block"
                data-testid="img-logo-dark"
              />
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-8">
              <a 
                href="#home" 
                className="relative text-foreground hover:text-primary transition-colors font-medium pb-2" 
                data-testid="link-home"
              >
                Home
                {currentHash === "#home" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"></span>
                )}
              </a>
              <a 
                href="#about" 
                className="relative text-foreground hover:text-primary transition-colors font-medium pb-2" 
                data-testid="link-about"
              >
                About
                {currentHash === "#about" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"></span>
                )}
              </a>
              <a 
                href="#program" 
                className="relative text-foreground hover:text-primary transition-colors font-medium pb-2" 
                data-testid="link-program"
              >
                Program
                {currentHash === "#program" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"></span>
                )}
              </a>
              <a 
                href="#mentors" 
                className="relative text-foreground hover:text-primary transition-colors font-medium pb-2" 
                data-testid="link-mentors"
              >
                Mentors
                {currentHash === "#mentors" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"></span>
                )}
              </a>
              <a 
                href="#registration" 
                className="relative text-foreground hover:text-primary transition-colors font-medium pb-2" 
                data-testid="link-join-us"
              >
                Join Us
                {currentHash === "#registration" && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-secondary"></span>
                )}
              </a>
            </nav>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                data-testid="link-facebook"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                data-testid="link-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                data-testid="link-instagram"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden bg-background">
            <div className="flex items-center justify-between h-16 px-4">
              <div className="flex items-center gap-2">
                <img 
                  src={logoImage} 
                  alt="Inventing Today with Morris Mbetsa" 
                  className="h-[40px] w-auto dark:hidden"
                  data-testid="img-logo-mobile"
                />
                <img 
                  src={logoWhite} 
                  alt="Inventing Today with Morris Mbetsa" 
                  className="h-[40px] w-auto hidden dark:block"
                  data-testid="img-logo-mobile-dark"
                />
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-foreground dark:text-white"
                data-testid="button-mobile-menu"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-background border-t border-border py-4">
              <nav className="flex flex-col space-y-4 px-4">
                <a href="#home" className="text-foreground hover:text-primary transition-colors font-medium" data-testid="link-mobile-home">
                  Home
                </a>
                <a href="#about" className="text-foreground hover:text-primary transition-colors font-medium" data-testid="link-mobile-about">
                  About
                </a>
                <a href="#program" className="text-foreground hover:text-primary transition-colors font-medium" data-testid="link-mobile-program">
                  Program
                </a>
                <a href="#mentors" className="text-foreground hover:text-primary transition-colors font-medium" data-testid="link-mobile-mentors">
                  Mentors
                </a>
                <a href="#registration" className="text-foreground hover:text-primary transition-colors font-medium" data-testid="link-mobile-join-us">
                  Join Us
                </a>
                <div className="flex items-center gap-3 pt-4">
                  <a 
                    href="#" 
                    className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    data-testid="link-mobile-facebook"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    data-testid="link-mobile-linkedin"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors"
                    data-testid="link-mobile-instagram"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
