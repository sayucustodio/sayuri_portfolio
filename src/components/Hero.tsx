import { ArrowRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-developer.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 bg-gradient-subtle overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-in-left">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  <span className="text-foreground">Hola, soy</span>
                  <br />
                  <span className="text-gradient-hero">Sayuri Custodio</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground font-light">
                  Desarrolladora Fullstack especializada en
                  <br />
                  <span className="text-primary font-medium">Web & Mobile</span>
                </p>
              </div>

              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                {/* PARA CLIENTES */}
              {/* Ayudo a startups, empresas y emprendedores a transformar sus ideas en aplicaciones web y móviles modernas, escalables y fáciles de usar. Como desarrolladora Fullstack, creo soluciones tecnológicas que no solo funcionan, sino que potencian negocios y conectan con los usuarios. */}
              Transformo ideas en soluciones tecnológicas de alto impacto, integrando frontend y backend para aportar valor real a equipos y organizaciones.

              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={scrollToContact}
                  className="bg-gradient-coral hover:shadow-coral text-lg px-8 py-3 group hover:scale-105 transition-all duration-300"
                >
                  Hablemos
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                {/* <Button
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-3 transition-all duration-300"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Descargar CV
                </Button> */}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-coral">2</div>
                  <div className="text-sm text-muted-foreground">Años Experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-coral">13</div>
                  <div className="text-sm text-muted-foreground">Proyectos</div>
                </div>
                {/* <div className="text-center">
                  <div className="text-2xl font-bold text-gradient-coral">6</div>
                  <div className="text-sm text-muted-foreground">Clientes Satisfechos</div>
                </div> */}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="animate-slide-in-right">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero rounded-3xl blur-2xl opacity-20 animate-float"></div>
              <img
                src={heroImage}
                alt="Sayuri Custodio - Fullstack Developer"
                className="relative rounded-3xl shadow-elegant hover-lift transition-all duration-500 w-full h-auto"
              />

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-coral rounded-full opacity-80 animate-float" style={{ animationDelay: '0s' }}></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-coral rounded-full opacity-60 animate-float" style={{ animationDelay: '2s' }}></div>
              <div className="absolute top-1/2 -right-8 w-12 h-12 bg-gradient-hero rounded-full opacity-70 animate-float" style={{ animationDelay: '4s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;