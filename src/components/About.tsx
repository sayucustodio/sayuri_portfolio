import {
  Calendar, Code, Coffee, Lightbulb, Terminal, Database, Cloud,
  Smartphone,
  Rocket
} from 'lucide-react';

const About = () => {
  const timeline = [
    {
      year: '2020',
      title: 'Primeros pasos en Desarrollo Web',
      description: 'Inicié en programación aprendiendo HTML, CSS y JavaScript, además de bases de datos con MySQL.',
      icon: Code,
    },
    {
      year: '2021',
      title: 'Backend con Java',
      description: 'Aprendí Java y Spring Boot, fortaleciendo mi lógica de programación y creando aplicaciones con conexión a MySQL.',
      icon: Terminal,
    },
    {
      year: '2022',
      title: 'Frameworks Backend y SQL',
      description: 'Me especialicé en PHP con Laravel y CodeIgniter, además de trabajar con SQL Server en entornos empresariales.',
      icon: Database,
    },
    {
      year: '2023',
      title: 'Frontend Moderno y Cloud',
      description: 'Expandí mis habilidades al frontend moderno con React.js y Vue, integrando servicios en la nube como Firebase y Google Cloud.',
      icon: Cloud,
    },
    {
      year: '2024',
      title: 'Mobile & Enterprise Developer',
      description: 'Aprendí Flutter y Dart para desarrollo móvil multiplataforma, Kotlin para Android nativo y .NET con C# para entornos corporativos, además de trabajar con Azure.',
      icon: Smartphone,
    },
    {
      year: '2025',
      title: 'Fullstack Avanzado',
      description: 'Incorporé React Native para mobile apps, Angular para proyectos web, y PostgreSQL como base de datos robusta. Actualmente sigo aprendiendo y ampliando mi stack.',
      icon: Rocket,
    },
  ];



  const skills = [
    // 🌐 Frontend
    { name: 'HTML & CSS', level: 95, icon: '🎨' },
    { name: 'JavaScript', level: 92, icon: '⚡' },
    { name: 'TypeScript', level: 88, icon: '🔷' },
    { name: 'React.js', level: 90, icon: '⚛️' },
    { name: 'Vue.js', level: 85, icon: '🖼️' },
    { name: 'Angular', level: 80, icon: '🅰️' },

    // ⚙️ Backend
    { name: 'Java & Spring Boot', level: 85, icon: '☕' },
    { name: 'PHP (Laravel / CodeIgniter)', level: 88, icon: '🐘' },
    { name: 'Node.js', level: 85, icon: '🟢' },
    { name: 'C# & .NET', level: 80, icon: '💻' },

    // 📱 Mobile
    { name: 'Flutter & Dart', level: 85, icon: '📱' },
    { name: 'Kotlin (Android)', level: 80, icon: '🤖' },
    { name: 'React Native', level: 82, icon: '📲' },

    // 🗄️ Bases de Datos
    { name: 'MySQL', level: 90, icon: '🐬' },
    { name: 'SQL Server', level: 85, icon: '🗄️' },
    { name: 'PostgreSQL', level: 80, icon: '🐘' },
    // { name: 'Firebase (NoSQL)', level: 78, icon: '🔥' },

    // ☁️ Cloud
    // { name: 'Google Cloud', level: 75, icon: '☁️' },
    // { name: 'Microsoft Azure', level: 72, icon: '🔹' },
  ];


  const tools = [
    // // 🌐 Frontend
    // 'HTML', 'CSS', 'JavaScript', 'TypeScript',
    // 'React.js', 'Vue.js', 'Angular',

    // // ⚙️ Backend
    // 'Java (Spring Boot)', 'PHP (Laravel, CodeIgniter)',
    // 'Node.js', 'C# (.NET)',

    // // 📱 Mobile
    // 'Flutter', 'Dart', 'Kotlin', 'React Native',

    // // 🗄️ Bases de datos
    // 'MySQL', 'SQL Server', 'PostgreSQL', 
    
    'Firebase',

    // ☁️ Cloud & DevOps
    'Google Cloud', 'Microsoft Azure', 'Git', 'Docker'
  ];


  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient-hero">Sobre Mí</span>
          </h2>
          {/* <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Desarrolladora apasionada por crear aplicaciones escalables que conectan necesidades humanas con soluciones tecnológicas innovadoras.
          </p> */}
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div className="scroll-reveal">
            <h3 className="text-2xl font-bold mb-8 text-foreground">Mi Trayectoria</h3>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-coral"></div>

              {timeline.map((item, index) => (
                <div key={index} className="relative flex items-start mb-8 last:mb-0">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-coral rounded-full flex items-center justify-center mr-6 shadow-coral">
                    <item.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center mb-2">
                      <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {item.year}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="scroll-reveal">
            <h3 className="text-2xl font-bold mb-8 text-foreground">Habilidades Técnicas</h3>

            {/* Grid de 2 columnas en desktop, 1 en mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {skills.map((skill, index) => (
                <div key={index} className="bg-card rounded-lg p-4 shadow-sm hover-lift">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{skill.icon}</span>
                      <span className="font-semibold text-foreground">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-coral h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Stack Tecnológico</h4>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Personal Touch */}
        <div className="mt-16 text-center bg-gradient-subtle rounded-2xl p-8 scroll-reveal">
          <h3 className="text-2xl font-bold text-foreground mb-4">¿Por qué elegirme?</h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Me especializo en desarrollar soluciones digitales que no solo destacan por su diseño y funcionalidad, sino que también generan valor real al negocio y mejoran la experiencia del usuario.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;