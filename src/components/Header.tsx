import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection('inicio')} 
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white">P</span>
              </div>
              <span className="text-foreground tracking-tight">
                Protodevlabs
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollToSection('inicio')} className="text-foreground/70 hover:text-primary transition-colors">
              Inicio
            </button>
            <button onClick={() => scrollToSection('nosotros')} className="text-foreground/70 hover:text-primary transition-colors">
              Sobre Nosotros
            </button>
            <button onClick={() => scrollToSection('servicios')} className="text-foreground/70 hover:text-primary transition-colors">
              Servicios
            </button>
            <button onClick={() => scrollToSection('productos')} className="text-foreground/70 hover:text-primary transition-colors">
              Productos
            </button>
            <button onClick={() => scrollToSection('blog')} className="text-foreground/70 hover:text-primary transition-colors">
              Blog
            </button>
            <button onClick={() => scrollToSection('contacto')} className="text-foreground/70 hover:text-primary transition-colors">
              Contacto
            </button>
            <Button onClick={() => scrollToSection('contacto')}>
              Solicitar información
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('inicio')} className="text-foreground/70 hover:text-primary transition-colors text-left px-4 py-2">
                Inicio
              </button>
              <button onClick={() => scrollToSection('nosotros')} className="text-foreground/70 hover:text-primary transition-colors text-left px-4 py-2">
                Sobre Nosotros
              </button>
              <button onClick={() => scrollToSection('servicios')} className="text-foreground/70 hover:text-primary transition-colors text-left px-4 py-2">
                Servicios
              </button>
              <button onClick={() => scrollToSection('productos')} className="text-foreground/70 hover:text-primary transition-colors text-left px-4 py-2">
                Productos
              </button>
              <button onClick={() => scrollToSection('blog')} className="text-foreground/70 hover:text-primary transition-colors text-left px-4 py-2">
                Blog
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-foreground/70 hover:text-primary transition-colors text-left px-4 py-2">
                Contacto
              </button>
              <div className="px-4 pt-2">
                <Button onClick={() => scrollToSection('contacto')} className="w-full">
                  Solicitar información
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
