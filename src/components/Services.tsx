import { Code, Cloud, Cog, Headphones, Database, Shield } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Code,
      title: 'Desarrollo de Software a Medida',
      description: 'Creamos soluciones personalizadas que se adaptan perfectamente a las necesidades específicas de tu empresa.'
    },
    {
      icon: Cloud,
      title: 'Sistemas SaaS',
      description: 'Plataformas en la nube escalables y seguras para gestionar tus operaciones empresariales desde cualquier lugar.'
    },
    {
      icon: Cog,
      title: 'Integración de Sistemas',
      description: 'Conectamos tus diferentes plataformas y herramientas para una operación fluida y automatizada.'
    },
    {
      icon: Database,
      title: 'Gestión de Datos',
      description: 'Soluciones robustas para almacenamiento, procesamiento y análisis de grandes volúmenes de información empresarial.'
    },
    {
      icon: Shield,
      title: 'Seguridad y Cumplimiento',
      description: 'Implementamos las mejores prácticas de seguridad para proteger tu información crítica de negocio.'
    },
    {
      icon: Headphones,
      title: 'Soporte Técnico',
      description: 'Equipo de soporte dedicado disponible para resolver cualquier incidencia y garantizar la continuidad operativa.'
    }
  ];

  return (
    <section id="servicios" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl lg:text-5xl text-foreground">Nuestros Servicios</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Ofrecemos una amplia gama de servicios de desarrollo de software diseñados 
            para impulsar la transformación digital de tu empresa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="group p-8 rounded-lg border border-border hover:border-primary/50 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="mb-3 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
