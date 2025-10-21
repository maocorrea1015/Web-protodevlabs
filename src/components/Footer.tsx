import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white">P</span>
              </div>
              <span className="text-white">Protodevlabs</span>
            </div>
            <p className="text-white/70 mb-4">
              Soluciones tecnológicas innovadoras para empresas que buscan transformar su manera de operar.
            </p>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('inicio')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('nosotros')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('servicios')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('productos')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Productos
                </button>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 text-white">Productos</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('productos')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Sistema de Autorías Web
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('productos')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Sistema de Cartera
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('productos')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Business Intelligence
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('productos')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Gestión de RRHH
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-white">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white/70 hover:text-primary transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-primary transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-primary transition-colors">
                  Aviso Legal
                </a>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contacto')} 
                  className="text-white/70 hover:text-primary transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © 2025 Protodevlabs. Todos los derechos reservados.
            </p>
            <p className="text-white/70 text-sm">
              Hecho con tecnología de vanguardia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
