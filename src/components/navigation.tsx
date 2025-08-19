import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "../../assets/logo.png";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-effect border-b border-primary/20 shadow-2xl"
          : "bg-transparent border-b border-white/10"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex-shrink-0 animate-fade-in-up">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="EcommerceExperts Logo"
                className="h-12 md:h-16 w-auto object-contain hover:scale-110 transition-transform duration-300"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {["home", "about", "services", "work", "contact"].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="nav-link text-foreground hover:text-gradient px-4 py-2 text-sm font-semibold capitalize transition-all duration-300 relative group hover:scale-105 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-primary hover:scale-105 text-white px-6 py-3 font-bold transition-all duration-300 transform shadow-lg hover:shadow-primary/25 rounded-xl"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground hover:text-primary transition-colors duration-300 hover:scale-110"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden transition-all duration-500 ease-in-out ${
          isMenuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 glass-effect border-t border-primary/20">
          {["home", "about", "services", "work", "contact"].map((item, index) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="block w-full text-left px-6 py-4 text-base font-semibold text-foreground hover:text-gradient hover:bg-primary/10 rounded-xl transition-all duration-300 capitalize animate-slide-in-left"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {item}
            </button>
          ))}

          <div className="pt-4">
            <Button
              onClick={() => scrollToSection("contact")}
              className="w-full bg-gradient-primary hover:scale-105 text-white py-4 font-bold transition-all duration-300 rounded-xl"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}