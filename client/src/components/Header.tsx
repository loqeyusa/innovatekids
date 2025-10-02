import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoImage from "@assets/it logo 2_1759371223032.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-12">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-between py-4">
          {/* Logo */}
          <div>
            <img 
              src={logoImage} 
              alt="Inventing Today with Morris Mbetsa" 
              className="h-[58px] w-auto"
              data-testid="img-logo"
            />
          </div>

          {/* Right Navigation & Login Button */}
          <div className="flex items-center gap-8">
            <a href="#about" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-about">
              About
            </a>
            <a href="#program" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-program">
              Program
            </a>
            <a href="#mentors" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-mentors">
              Mentors
            </a>
            <a href="#contact" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-contact">
              Contact
            </a>
            <Button className="bg-secondary hover:bg-[#c52f27] text-white font-bold px-5 py-2 rounded-md" data-testid="button-login">
              Login
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-between h-16">
          <div>
            <img 
              src={logoImage} 
              alt="Inventing Today with Morris Mbetsa" 
              className="h-[46px] w-auto"
              data-testid="img-logo-mobile"
            />
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#about" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-mobile-about">
                About
              </a>
              <a href="#program" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-mobile-program">
                Program
              </a>
              <a href="#mentors" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-mobile-mentors">
                Mentors
              </a>
              <a href="#contact" className="text-primary hover:text-secondary transition-colors font-medium" data-testid="link-mobile-contact">
                Contact
              </a>
              <div className="pt-4">
                <Button className="bg-secondary hover:bg-[#c52f27] text-white font-bold w-full" data-testid="button-mobile-login">
                  Login
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
