import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Clock, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";
import { useState } from "react";
import logoImage from "@assets/it logo 21_1759458870828.png";
import logoWhite from "@assets/white _1759543961316.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background sticky top-0 z-50">
      {/* Top Info Bar - Desktop Only */}
      <div className="hidden md:block bg-muted/30 border-b border-border">
        <div className="max-w-7xl mx-auto px-12 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div>
              <img 
                src={logoImage} 
                alt="Inventing Today with Morris Mbetsa" 
                className="h-[70px] w-auto dark:hidden"
                data-testid="img-logo"
              />
              <img 
                src={logoWhite} 
                alt="Inventing Today with Morris Mbetsa" 
                className="h-[70px] w-auto hidden dark:block"
                data-testid="img-logo-dark"
              />
            </div>

            {/* Info Sections */}
            <div className="flex items-center gap-12 text-sm">
              {/* Call */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Phone className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Call</div>
                  <div>+1 (555) 123-4567</div>
                </div>
              </div>

              {/* Work Time */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Clock className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Work Time</div>
                  <div>Mon - Fri 9 AM - 6 PM</div>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-secondary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Address</div>
                  <div>San Francisco, CA</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-primary">
        <div className="max-w-7xl mx-auto px-12">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-between py-4">
            {/* Navigation Menu */}
            <nav className="flex items-center gap-8">
              <a href="#home" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-home">
                Home
              </a>
              <a href="#about" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-about">
                About
              </a>
              <a href="#program" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-program">
                Program
              </a>
              <a href="#mentors" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mentors">
                Mentors
              </a>
              <a href="#blog" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-blog">
                Blog
              </a>
              <a href="#contact" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-contact">
                Contact
              </a>
            </nav>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                data-testid="link-facebook"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                data-testid="link-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                data-testid="link-instagram"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center justify-between h-16">
            <div>
              <img 
                src={logoWhite} 
                alt="Inventing Today with Morris Mbetsa" 
                className="h-[46px] w-auto"
                data-testid="img-logo-mobile"
              />
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/20"
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-white/20 py-4">
              <nav className="flex flex-col space-y-4">
                <a href="#home" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mobile-home">
                  Home
                </a>
                <a href="#about" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mobile-about">
                  About
                </a>
                <a href="#program" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mobile-program">
                  Program
                </a>
                <a href="#mentors" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mobile-mentors">
                  Mentors
                </a>
                <a href="#blog" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mobile-blog">
                  Blog
                </a>
                <a href="#contact" className="text-white hover:text-white/80 transition-colors font-medium" data-testid="link-mobile-contact">
                  Contact
                </a>
                <div className="flex items-center gap-3 pt-4">
                  <a 
                    href="#" 
                    className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    data-testid="link-mobile-facebook"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                    data-testid="link-mobile-linkedin"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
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
