import { Target, Eye, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function About() {
  const values = [
    {
      icon: Target,
      title: 'Misión',
      description: 'Proporcionar soluciones tecnológicas innovadoras que impulsen la transformación digital de las empresas, optimizando sus procesos y aumentando su competitividad en el mercado.'
    },
    {
      icon: Eye,
      title: 'Visión',
      description: 'Ser la empresa líder en desarrollo de software empresarial, reconocida por nuestra excelencia técnica, compromiso con la innovación y capacidad de crear soluciones que generen valor real.'
    },
    {
      icon: Award,
      title: 'Experiencia',
      description: 'Más de 10 años desarrollando sistemas empresariales robustos y escalables, con un equipo de expertos comprometidos con la calidad y la satisfacción del cliente.'
    }
  ];

  return (
    <section id="nosotros" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl lg:text-5xl text-foreground">Quiénes Somos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Somos Protodevlabs, una empresa especializada en el desarrollo de software empresarial 
            con enfoque en soluciones SaaS que transforman la manera en que las empresas operan.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="mb-4 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
