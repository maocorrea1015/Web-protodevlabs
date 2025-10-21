import { Zap, Clock, Headset, CheckCircle2 } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: 'Eficiencia Operativa',
      description: 'Automatiza procesos manuales y reduce tiempos de ejecución hasta en un 70%, permitiendo que tu equipo se enfoque en tareas estratégicas.'
    },
    {
      icon: Clock,
      title: 'Implementación Rápida',
      description: 'Sistemas listos para usar con configuración personalizada. Comienza a ver resultados desde las primeras semanas de implementación.'
    },
    {
      icon: Headset,
      title: 'Soporte Dedicado',
      description: 'Equipo técnico especializado disponible para resolver dudas y garantizar el funcionamiento óptimo de todos nuestros sistemas.'
    },
    {
      icon: CheckCircle2,
      title: 'Calidad Garantizada',
      description: 'Desarrollamos bajo los más altos estándares de calidad, con pruebas exhaustivas y actualizaciones constantes para mantener tu sistema al día.'
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl lg:text-5xl text-foreground">¿Por Qué Elegirnos?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Nos diferenciamos por nuestro compromiso con la excelencia y la satisfacción del cliente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6 mx-auto">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-border">
          <div className="text-center">
            <div className="mb-2 text-4xl lg:text-5xl text-primary">+200</div>
            <p className="text-muted-foreground">Clientes Satisfechos</p>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl lg:text-5xl text-primary">+500</div>
            <p className="text-muted-foreground">Proyectos Completados</p>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl lg:text-5xl text-primary">10+</div>
            <p className="text-muted-foreground">Años de Experiencia</p>
          </div>
          <div className="text-center">
            <div className="mb-2 text-4xl lg:text-5xl text-primary">99%</div>
            <p className="text-muted-foreground">Satisfacción del Cliente</p>
          </div>
        </div>
      </div>
    </section>
  );
}
