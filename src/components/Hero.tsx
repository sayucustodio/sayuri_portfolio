import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/avatar_sayu_2.jpg';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const scrollToProject = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium mb-4">
                🚀 Fullstack Developer
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-gray-900 dark:text-white">Hola, soy</span>
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Sayuri Custodio
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-light">
                Transformo ideas en experiencias digitales 
                <span className="block text-blue-600 dark:text-blue-400 font-medium">
                  que resuelven problemas reales
                </span>
              </p>
            </div>
{/* Ayudo a startups, empresas y emprendedores a transformar sus ideas en aplicaciones web y móviles modernas, escalables y fáciles de usar. Como desarrolladora Fullstack, creo soluciones tecnológicas que no solo funcionan, sino que potencian negocios y conectan con los usuarios. */}
{/* Transformo ideas en soluciones tecnológicas de alto impacto, integrando frontend y backend para aportar valor real a equipos y organizaciones. */}
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg">
              Creo soluciones fullstack innovadoras que conectan tecnología y negocio. 
              Especializada en desarrollar aplicaciones web y móviles escalables, 
              para aportar valor real a equipos y organizaciones.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToContact}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-6 rounded-xl hover:shadow-2xl transition-all duration-300 group"
                size="lg"
              >
                Hablemos
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                variant="outline"
                onClick={scrollToProject}
                className="border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 text-lg px-8 py-6 rounded-xl transition-all duration-300"
                size="lg"
              >
                Ver Proyectos
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">10+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Proyectos Completados</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">1+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Años de Experiencia</div>
              </div>
            </div>
          </div>

         {/* Image */}
<div className="relative flex justify-center lg:justify-end">
  <div className="relative">
    {/* Main background shape - círculo gradiente moderno */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/15 to-pink-500/10 rounded-full w-80 h-auto -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
    
    {/* Image container sin fondo blanco - manteniendo tamaño original */}
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={heroImage}
          alt="Sayuri Custodio - Fullstack Developer"
          className="w-full h-auto object-cover rounded-2xl transform hover:scale-105 transition-transform duration-700 shadow-2xl border-4 border-white/10 dark:border-gray-800/20"
        />
        
        {/* Overlay gradient sutil */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl"></div>
      </div>
      
      {/* Floating badge moderno */}
      <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">8</div>
          <div className="text-xs text-white/80">Proyectos Activos</div>
        </div>
      </div>
    </div>

    {/* Decorative elements modernos */}
    <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-500 rounded-full opacity-60 animate-bounce"></div>
    <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-purple-500 rounded-full opacity-40 animate-pulse"></div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;