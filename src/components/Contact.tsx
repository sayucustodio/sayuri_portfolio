import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'sayuricustodio06@gmail.com',
      href: 'mailto:sayuricustodio06@gmail.com',
      gradient: 'bg-gradient-coral'
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: '+51 966442710',
      href: 'tel:+51966442710',
      gradient: 'bg-gradient-coral'
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'Perú',
      href: '#',
      gradient: 'bg-gradient-hero'
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/sayuri-custodio-arroyo-58980324b',
      color: 'hover:text-blue-600'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/sayucustodio',
      color: 'hover:text-gray-800'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      href: 'https://www.instagram.com/sayu_0609/',
      color: 'hover:text-blue-400'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient-hero">Hablemos</span>
          </h2>
          {/* <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a hacerlas realidad
          </p> */}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="scroll-reveal">
              <h3 className="text-2xl font-bold text-foreground mb-8">Información de Contacto</h3>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-center p-4 bg-card rounded-xl border border-border hover-lift hover-glow transition-all duration-300 group"
                  >
                    <div className={`w-12 h-12 ${info.gradient} rounded-lg flex items-center justify-center mr-4 shadow-coral group-hover:scale-110 transition-transform duration-300`}>
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{info.label}</div>
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Sígueme</h4>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:shadow-coral transition-all duration-300 hover:scale-110`}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="scroll-reveal">
              <div className="bg-card rounded-2xl p-8 border border-border shadow-elegant">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  {/* ¿Listo para empezar tu proyecto? */}
                  Lista para aportar a tu equipo
                </h3>
                
                <div className="space-y-6">
                  {/* <p className="text-muted-foreground">
                    Estoy disponible para proyectos freelance y oportunidades de trabajo remoto. 
                    Especialmente interesada en:
                  </p>

                  <ul className="space-y-3">
                    {[
                      'Desarrollo de aplicaciones web modernas',
                      'Aplicaciones móviles multiplataforma',
                      'Sistemas backend escalables',
                      'Consultoría técnica y arquitectura'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        {item}
                      </li>
                    ))}
                  </ul> */}
                  <p className="text-muted-foreground">
  
  Estoy interesada en oportunidades para integrarme a equipos dinámicos donde pueda aportar mis habilidades técnicas y colaborar en proyectos desafiantes.
</p>

{/* <ul className="space-y-3">
  {[
    'Desarrollo de aplicaciones web con React, Next.js y APIs RESTful',
    'Aplicaciones móviles multiplataforma con Flutter y React Native',
    'Diseño y desarrollo de sistemas backend escalables con Node.js y .NET',
    'Optimización de bases de datos, integraciones y arquitectura de software'
  ].map((item, index) => (
    <li key={index} className="flex items-center text-muted-foreground">
      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
      {item}
    </li>
  ))}
</ul> */}


                  <div className="pt-4">
                    <Button
                      className="w-full bg-gradient-coral hover:shadow-coral text-lg py-3 group"
                      onClick={() => window.open('mailto:sayuricustodio06@gmail.com', '_blank')}
                    >
                      <Mail className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                      Enviar Email
                    </Button>
                  </div>

                  {/* <div className="text-center">
                    <p className="text-sm text-muted-foreground">
                      Respuesta garantizada en menos de 24 horas
                    </p>
                  </div> */}
                </div>
              </div>

              {/* Availability Status */}
              {/* <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-pulse"></div>
                  <span className="text-green-800 font-semibold">Disponible para nuevos proyectos</span>
                </div>
                <p className="text-green-700 text-sm mt-1">
                  Actualmente aceptando proyectos para Q1 2024
                </p>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;