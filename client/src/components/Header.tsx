import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoImage from "@assets/it logo 2_1759371223032.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center h-24 gap-4">
          {/* Left Navigation */}
          <nav className="hidden md:flex items-center justify-start space-x-8">
            <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-about">
              About
            </a>
            <a href="#program" className="text-foreground hover:text-primary transition-colors" data-testid="link-program">
              Program
            </a>
          </nav>

          {/* Center Logo */}
          <div className="flex items-center justify-center">
            <img 
              src={logoImage} 
              alt="Inventing Today with Morris Mbetsa" 
              className="h-20 w-auto"
              data-testid="img-logo"
            />
          </div>

          {/* Right Navigation & Buttons */}
          <div className="hidden md:flex items-center justify-end space-x-8">
            <nav className="flex items-center space-x-8">
              <a href="#mentors" className="text-foreground hover:text-primary transition-colors" data-testid="link-mentors">
                Mentors
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="link-contact">
                Contact
              </a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="outline" data-testid="button-login">
                Login
              </Button>
              <Button data-testid="button-register">
                Register Child
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-4">
              <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-about">
                About
              </a>
              <a href="#program" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-program">
                Program
              </a>
              <a href="#mentors" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-mentors">
                Mentors
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-contact">
                Contact
              </a>
              <div className="flex flex-col space-y-2 pt-4">
                <Button variant="outline" data-testid="button-mobile-login">
                  Login
                </Button>
                <Button data-testid="button-mobile-register">
                  Register Child
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}