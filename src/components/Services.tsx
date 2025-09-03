import { Globe, Smartphone, Server, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Desarrollo Web',
      description: 'Construcción de aplicaciones web modernas y escalables utilizando React.js, Vue.js, Angular y .NET.',
      features: [
        'Single Page Applications (SPA)',
        'Aplicaciones empresariales con .NET y C#',
        'Integración con bases de datos (MySQL, SQL Server, PostgreSQL)',
        'Optimización de rendimiento y seguridad'
      ],
      gradient: 'bg-gradient-coral'
    },
    {
      icon: Smartphone,
      title: 'Desarrollo Móvil',
      description: 'Aplicaciones móviles nativas y multiplataforma con Flutter, Kotlin y React Native, integradas con servicios en la nube y bases de datos en tiempo real.',
      features: [
        'Apps iOS y Android',
        'Integración con APIs y Firebase',
        'Conexión con bases de datos SQL y NoSQL',
        'Push notifications y mensajería en tiempo real',
        // 'Publicación en App Store y Google Play'
      ],
      gradient: 'bg-gradient-coral'
    },
    
    {
      icon: Server,
      title: 'Backend & APIs',
      description: 'Diseño de arquitecturas backend robustas con Node.js, Spring Boot, PHP (Laravel/CodeIgniter) y .NET.',
      features: [
        'REST & GraphQL APIs',
        'Microservicios y cloud (Azure, Google Cloud)',
        'Bases de datos SQL/NoSQL',
        'Pruebas automatizadas e integración continua'
      ],
      gradient: 'bg-gradient-hero'
    },
    {
      icon: Palette,
      title: 'UI/UX & Sistemas de Diseño',
      description: 'Creación de interfaces intuitivas y alineadas con estándares de usabilidad.',
      features: [
        'Prototipado interactivo',
        'Design Systems y componentes reutilizables',
        'Investigación y pruebas de usabilidad',
        'Accesibilidad web'
      ],
      gradient: 'bg-gradient-coral'
    }
  ];
// PARA CLIENTES
/*const services = [
  {
    icon: Globe,
    title: 'Desarrollo Web',
    description: 'Sitios y aplicaciones web rápidas, modernas y seguras, adaptadas a las necesidades de tu negocio.',
    features: [
      'Páginas y tiendas online',
      'Sistemas administrativos y dashboards',
      'Aplicaciones personalizadas',
      'Webs responsivas y optimizadas'
    ],
    gradient: 'bg-gradient-coral'
  },
  {
    icon: Smartphone,
    title: 'Desarrollo Móvil',
    description: 'Aplicaciones móviles multiplataforma que funcionan en iOS y Android con excelente rendimiento.',
    features: [
      'Apps personalizadas para empresas',
      'Conexión con servicios y APIs',
      'Notificaciones en tiempo real',
      'Publicación en App Store y Google Play'
    ],
    gradient: 'bg-gradient-coral'
  },
  {
    icon: Server,
    title: 'Backend & APIs',
    description: 'Sistemas backend confiables que permiten escalar tu negocio y conectar servicios.',
    features: [
      'Integraciones con sistemas externos',
      'Gestión de bases de datos',
      'Servicios en la nube',
      'Automatización de procesos'
    ],
    gradient: 'bg-gradient-hero'
  },
  {
    icon: Palette,
    title: 'Diseño UI/UX',
    description: 'Interfaces atractivas y fáciles de usar que conectan con tus clientes y mejoran la experiencia.',
    features: [
      'Prototipos antes del desarrollo',
      'Diseños modernos y funcionales',
      'Experiencia de usuario optimizada',
      'Mayor retención y conversión'
    ],
    gradient: 'bg-gradient-coral'
  }
];
*/

  return (
    <section id="services" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient-hero">Mis Servicios</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {/* Ofrezco soluciones de software que abarcan todo el ciclo de desarrollo, desde el análisis hasta el despliegue, garantizando aplicaciones modernas, escalables y orientadas al usuario */}
                      {/* PARA CLIENTES */}
                      {/* Transformo tu idea en una aplicación lista para usar, moderna y fácil de escalar. */}

          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover-lift hover-glow transition-all duration-500 scroll-reveal"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 ${service.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative p-8 h-full">
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${service.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-coral group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 flex-grow">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Hover Effect Line */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-coral transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        {/* <div className="text-center mt-16">
          <div className="bg-card rounded-2xl p-8 shadow-elegant scroll-reveal">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              ¿Listo para llevar tu proyecto al siguiente nivel?
            </h3>
            <p className="text-muted-foreground mb-6">
              Conversemos sobre cómo puedo ayudarte a crear la solución perfecta para tu negocio
            </p>
            <button 
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-coral text-white px-8 py-3 rounded-lg font-semibold hover:shadow-coral hover:scale-105 transition-all duration-300"
            >
              Iniciar Proyecto
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Services;