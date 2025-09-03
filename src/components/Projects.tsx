import { useState } from 'react';
import { ExternalLink, Github, Smartphone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import projectWeb from '@/assets/project-web.jpg';
import projectMobile from '@/assets/project-mobile.jpg';
import projectEdutest from '@/assets/projects/project-edutest.png'
import projectGica from '@/assets/projects/project-gica-certification.png'
import projectWinnodent from '@/assets/projects/project-winnodental.png'
import projectSteamsegurai from '@/assets/projects/project-stemai.png'
import projectInmuno from '@/assets/projects/project-inmuno.png'
import projectMovieS from '@/assets/projects/project-movie.png'
import projectSmart from '@/assets/projects/project-smart.png'
import projectGeorest from '@/assets/projects/project-georest.png'
const Projects = () => {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'GICA CERTIFICATION',
      description: 'Sitio web informativo para certificación y asesoría de tesis de la empresa Gica Ingenieros. Fue uno de mis primeros proyectos reales, donde apliqué mis bases en desarrollo web para resolver una necesidad empresarial.',
      category: 'web',
      year: 2020,
      image: projectGica, // coloca aquí la imagen que usarás
      technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      details: [
        'El objetivo fue brindar a los usuarios una plataforma clara y atractiva que comunique los servicios de manera profesional.',
        'Se diseñó como una página informativa con secciones estratégicas: servicios, beneficios, testimonios y contacto.',
        'Aplicación de conocimientos frontend en un proyecto real, adaptando la solución a las necesidades de la empresa.'
      ],
      demoUrl: 'https://gica-certification.vercel.app/',
      repoUrl: 'https://github.com/sayucustodio/gica-certification',
      featured: true
      
    },
    {
      id: 6,
      title: 'Georest',
      description: 'Aplicación móvil para registrar y visualizar restaurantes cercanos en base a la ubicación del usuario. Permite registrar locales en el mapa y explorar los más próximos en tiempo real.',
      category: 'mobile',
      year: 2025,
      image: projectGeorest, // coloca aquí la imagen que usarás
      technologies: ['Flutter', 'Dart', 'SQLite', 'Google Maps API', '.NET', 'Google Cloud'],
      details: [
        'Desarrollada en Flutter con integración de Google Maps para mostrar y registrar restaurantes en función de la geolocalización.',
        'Uso de SQLite para almacenamiento local de datos y sincronización con backend en .NET.',
        'Implementación de Google Cloud para la gestión de APIs y servicios de mapas.',
        'Aplicación enfocada en brindar una experiencia práctica y dinámica al usuario, combinando geolocalización y gestión de datos.'
      ],
      demoUrl: 'https://github.com/sayucustodio/georest', // si la subiste a Play Store / APK
      repoUrl: 'https://github.com/sayucustodio/georest', // si lo tienes en GitHub
      featured: false
    },
    {
      id: 2,
      title: 'EDUTEST',
      description: 'Landing page de presentación de exámenes simulacro para estudiantes. Fue mi primer proyecto práctico para aprender React y aplicar conocimientos en desarrollo web moderno.',
      category: 'web',
      year: 2022,
      image: projectEdutest, // coloca aquí la imagen que usarás
      technologies: ['React.js', 'Vue.js', 'CSS Modules'],
      details: [
        'Mi primer proyecto desarrollado con React, creado para poner en práctica mis conocimientos en desarrollo web moderno.',
        'Landing page sencilla y funcional enfocada en la presentación de un sistema de exámenes simulacro.',
        'Aprendí a estructurar un proyecto en React, manejar componentes reutilizables, estilos modulares y aplicar buenas prácticas en frontend.'
      ],
      demoUrl: 'https://edutest-sca.vercel.app/',
      repoUrl: 'https://github.com/sayucustodio/edutest_sca',
      featured: true
    },
    
    {
      id: 4,
      title: 'STEAMSEGURAAI',
      description: 'Landing page creada durante un hackatón con el objetivo de promover la educación digital y fortalecer la participación de mujeres y niñas en carreras STEM. Fue una solución innovadora que diseñé como propuesta para abordar esta problemática social mediante la tecnología.',
      category: 'web',
      year: 2025,
      image: projectSteamsegurai, // coloca aquí la imagen que usarás
      technologies: ['React.js', 'Tailwind CSS', 'UX/UI Design', 'Firebase'],
      details: [
        'Participación en un hackatón enfocado en la inclusión de mujeres y niñas en áreas STEM.',
        'La solución consistió en una landing page educativa que presenta la importancia de la participación femenina en la ciencia y tecnología.',
        'Se trabajó bajo presión de tiempo, aplicando diseño web responsivo y comunicación visual clara.',
        'El proyecto me permitió aprender sobre innovación social y cómo la tecnología puede ser un medio para inspirar cambios positivos.'
      ],
      demoUrl: 'https://stemsegura.vercel.app/', // coloca el enlace si lo tienes desplegado
      repoUrl: 'https://github.com/sayucustodio/stemsegura', // coloca el enlace a tu repositorio si está en GitHub
      featured: false
    },
    {
      id: 5,
      title: 'SMART - Gestión Documentaria y Accesos',
      description: 'Aplicación móvil para la gestión documentaria de empresas locales y el control de acceso de personal autorizado. Permite registrar, validar y consultar documentos, además de administrar autorizaciones y alertas en tiempo real.',
      category: 'mobile',
      year: 2024,
      image: projectSmart, // reemplaza con la imagen que uses
      technologies: ['Flutter', 'Dart', 'SQL Server', '.NET (C#)', 'Firebase (Notificaciones)'],
      details: [
        'Módulos de gestión documentaria: registro, vencimientos, estados y auditoría de cambios.',
        'Control de accesos: alta/baja de personal autorizado, verificación rápida y trazabilidad.',
        'Backend en .NET (C#) con SQL Server para operaciones seguras y escalables.',
        'Notificaciones push con Firebase para alertar sobre vencimientos, accesos y aprobaciones.',
        'Soporte para uso en campo con sincronización y manejo de conectividad intermitente.'
      ],
      demoUrl: '#',   // enlace a APK / TestFlight si lo tienes
      repoUrl: '#',   // enlace al repositorio si es público
      featured: true
    },
    {
      id: 3,
      title: 'WINNODENT - Sistema de Gestión Dental',
      description: 'Sistema web para administración de clínicas dentales, optimizando atención, gestión de pacientes y control administrativo.',
      category: 'web',
      year: 2023,
      image: projectWinnodent, // coloca aquí la imagen que usarás
      technologies: ['PHP', 'CodeIgniter', 'PostgreSQL', 'Vue.js', 'Docker', 'Git'],
      details: [
        'Incluye módulos: login seguro, gestión de pacientes y médicos, citas, pagos y facturación electrónica, diagnósticos, medicamentos, reportes y dashboard.',
        'Desarrollo completo del sistema: diseño de base de datos, backend, frontend e integración de facturación y reportes.',
        'Experiencia en construcción de soluciones escalables con tecnologías modernas y buenas prácticas.'
      ],
      demoUrl: '#',
      repoUrl: '#',
      featured: true
    },
    {
      id: 7,
      title: 'INMUNO - Control de Vacunación Pediátrica',
      description: 'App móvil para médicos y padres que centraliza el historial de vacunas, recordatorios y seguimiento del esquema pediátrico por edad.',
      category: 'mobile',
      year: 'En proceso',
      image: projectInmuno, // reemplaza con tu imagen
      technologies: ['React Native', 'PostgreSQL', 'Supabase', '.NET (C#)', 'Firebase (Notificaciones)', 'Figma'],
      details: [
        'Módulos para perfil del niño, cronograma por edad y validación de dosis pendientes.',
        'Backend en .NET (C#) con Postgres/Supabase para auth, almacenamiento y APIs seguras.',
        'Recordatorios push con Firebase: próximas dosis, refuerzos y citas.',
        'Panel para médicos: registro de vacunación, notas clínicas y verificación de lote.',
        'Diseño creado en Figma y componentes reutilizables para UI consistente.'
      ],
      demoUrl: 'https://github.com/sayucustodio/inmuno',   // link a demo / video / TestFlight / APK
      repoUrl: 'https://github.com/sayucustodio/inmuno',   // link al repositorio si es público
      featured: true
    },
    {
      id: 8,
      title: 'MOVIE - Gestión de Préstamos de Películas',
      description: 'Sistema web para administrar catálogo, préstamos, devoluciones y reportes de películas con panel de control.',
      category: 'web',
      year: '2023',
      image: projectMovieS, // reemplaza con la imagen del proyecto
      technologies: ['Laravel', 'PHP', 'SQL Server', 'Vue.js', 'Power BI'],
      details: [
        'Módulos: catálogo, socios/usuarios, préstamos, devoluciones y sanciones.',
        'Backend en Laravel (PHP) con SQL Server: autenticación, roles/permisos y API REST.',
        'Frontend con Vue.js: vistas reactivas, filtros, paginación y búsqueda avanzada.',
        'KPIs y tableros con Power BI: rotación de títulos, morosidad y demanda por género.',
        'Soporte de código de barras/QR para agilizar registro y control en mostrador.'
      ],
      demoUrl: '#',   // pon el enlace si tienes demo desplegada
      repoUrl: 'https://github.com/sayucustodio/movie2',   // pon el enlace al repositorio si es público
      featured: true
    }
    
    
    
    
  ];
  

  const tabs = [
    { id: 'all', label: 'Todos', icon: null },
    { id: 'web', label: 'Web', icon: Globe },
    { id: 'mobile', label: 'Móvil', icon: Smartphone }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeTab);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient-hero">Mis Proyectos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Una selección de proyectos que demuestran mi experiencia en desarrollo web y móvil
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-coral text-white shadow-coral'
                  : 'bg-card text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {tab.icon && <tab.icon className="w-4 h-4 mr-2" />}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="overflow-x-auto scrollbar-hide">
  <div className="flex space-x-6 py-4">
    {filteredProjects.map((project, index) => (
      <div
        key={project.id}
        className="min-w-[350px] max-w-[400px] flex-shrink-0 group bg-card rounded-2xl overflow-hidden border border-border hover-lift hover-glow transition-all duration-500"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        {/* Project Image */}
        <div className="relative overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                project.category === 'web' ? 'bg-gradient-coral' : 'bg-gradient-coral'
              }`}
            >
               {project.year}
            </span>
            {/* Año */}
            {/* <span className="px-3 py-1 rounded-full text-xs font-semibold bg-muted/70 text-white">
              {project.year}
            </span> */}
          </div>
        </div>

        {/* Project Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech, techIndex) => (
              <span
                key={techIndex}
                className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              size="sm"
              className="bg-gradient-coral hover:shadow-coral flex-1"
              onClick={() => window.open(project.demoUrl, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              {(project.category=='web') ? 'Ver Demo':'Ver repositorio'}   
            </Button>
            {(project.category=='web') ? <Button
              size="sm"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={() => window.open(project.repoUrl, '_blank')}
            >
              <Github className="w-4 h-4" />
            </Button>:''}   
            
            {/* Ver Detalle */}
            {/* <Button
              size="sm"
              variant="secondary"
              className="flex-1"
              onClick={() => alert(`Detalles de ${project.title}`)} // aquí puedes abrir modal
            >
              Ver Detalle
            </Button> */}
          </div>
        </div>
      </div>
    ))}
  </div>
</div>


        {/* More Projects CTA */}
        {/* <div className="text-center mt-12">
          <Button
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            <Github className="w-5 h-5 mr-2" />
            Ver Más en GitHub
          </Button>
        </div> */}
      </div>
    </section>
  );
};

export default Projects;