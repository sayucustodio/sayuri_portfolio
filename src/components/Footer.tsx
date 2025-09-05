import { Code2, Heart, Coffee } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Inicio', href: '#home' },
    { label: 'Sobre Mí', href: '#about' },
    { label: 'Servicios', href: '#services' },
    { label: 'Proyectos', href: '#projects' },
    { label: 'Contacto', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-coral rounded-full -translate-x-20 -translate-y-20"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-coral rounded-full translate-x-16 translate-y-16"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gradient-hero rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <Code2 className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-gradient-coral">
                Sayuri Custodio
              </span>
            </div>
            <p className="text-secondary-foreground/80 leading-relaxed">
              Desarrolladora fullstack especializada en crear experiencias digitales 
              excepcionales que impulsan el crecimiento de los negocios.
            </p>
            <div className="flex items-center space-x-2 text-sm text-secondary-foreground/60">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>y mucho</span>
              <Coffee className="w-4 h-4 text-amber-600" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-secondary-foreground">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-secondary-foreground/80 hover:text-primary transition-colors duration-300 hover:translate-x-1 transform inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-secondary-foreground">
              Información de Contacto
            </h3>
            <div className="space-y-3">
              <a 
                href="mailto:sayuricustodio06@gmail.com"
                className="block text-secondary-foreground/80 hover:text-primary transition-colors duration-300"
              >
                sayuricustodio06@gmail.com
              </a>
              <a 
                href="tel:+51966442710"
                className="block text-secondary-foreground/80 hover:text-primary transition-colors duration-300"
              >
                +51 966442710
              </a>
              <span className="block text-secondary-foreground/80">
                Perú
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-secondary-foreground/20"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-secondary-foreground/60">
            © {currentYear} Sayuri Custodio. Todos los derechos reservados.
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-secondary-foreground/60">
            <span>Disponible para proyectos freelance</span>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="absolute bottom-8 right-8 w-12 h-12 bg-gradient-coral rounded-full flex items-center justify-center text-white hover:shadow-coral hover:scale-110 transition-all duration-300 group"
        >
          <svg 
            className="w-5 h-5 group-hover:-translate-y-1 transition-transform" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;