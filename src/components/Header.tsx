import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onNavigate?: (section: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (section: string) => {
    onNavigate?.(section);
    setMenuOpen(false);

    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold text-foreground  ">
            Recruiting Without Limits.
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Button variant="ghost" onClick={() => handleNavClick('home')} className="nav-link">
              Home
            </Button>
            <Button variant="ghost" onClick={() => handleNavClick('features')} className="nav-link">
              Features
            </Button>
            <Button variant="ghost" onClick={() => handleNavClick('ai')} className="nav-link">
              AI & Community
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <Button
                variant="ghost"
                onClick={() => handleNavClick('home')}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 justify-start"
              >
                Home
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleNavClick('features')}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 justify-start"
              >
                Features
              </Button>
              <Button
                variant="ghost"
                onClick={() => handleNavClick('ai')}
                className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 justify-start"
              >
                AI & Community
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}