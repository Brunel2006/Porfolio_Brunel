import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navItems = [
    { id: "home", label: "Accueil" },
    { id: "about", label: "À Propos" },
    { id: "skills", label: "Compétences" },
    { id: "projects", label: "Projets" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-slate-95 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b shadow-lg" : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand / Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="text-lg md:text-xl font-semibold tracking-tight"
            aria-label="Aller à l'accueil"
          >
            <span className="text-primary">&lt;</span>
            <span className="mx-1">JB DEV</span>
            <span className="text-primary">/ &gt;</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <Button size="sm" onClick={() => scrollToSection("contact")} className="shadow-md">
                Me Contacter
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label="Ouvrir le menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 bg-background/95 backdrop-blur-sm border-t rounded-b-lg overflow-hidden">
            <div className="flex flex-col gap-2 p-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left hover:text-primary transition-colors py-2"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-2 py-2"
              >
                <Button size="sm" className="w-full">Me Contacter</Button>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}