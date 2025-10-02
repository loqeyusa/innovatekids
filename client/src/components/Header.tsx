import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="text-3xl font-bold text-primary" data-testid="text-logo">
            IT
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors" data-testid="link-home">
              Home
            </a>
            <a href="#programs" className="text-foreground hover:text-primary transition-colors" data-testid="link-programs">
              Programs
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-about">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="link-contact">
              Contact
            </a>
          </nav>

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
              <a href="#home" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-home">
                Home
              </a>
              <a href="#programs" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-programs">
                Programs
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-about">
                About
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors" data-testid="link-mobile-contact">
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
