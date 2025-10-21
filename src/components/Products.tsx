import { FileText, Wallet, BarChart, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

export function Products() {
  const products = [
    {
      icon: FileText,
      title: 'Sistema de Autorías Web',
      description: 'Plataforma integral para la creación, gestión y publicación de contenido web. Incluye editor visual, gestión de usuarios, control de versiones y análisis de rendimiento.',
      features: ['Editor visual intuitivo', 'Gestión de permisos', 'SEO optimizado', 'Analytics integrado']
    },
    {
      icon: Wallet,
      title: 'Sistema de Cartera',
      description: 'Solución completa para la gestión financiera empresarial. Controla cuentas por cobrar, cuentas por pagar, facturación y reportes financieros en tiempo real.',
      features: ['Facturación electrónica', 'Reportes en tiempo real', 'Gestión de pagos', 'Conciliación bancaria']
    },
    {
      icon: BarChart,
      title: 'Sistema de Business Intelligence',
      description: 'Herramienta de análisis avanzado que transforma tus datos en insights accionables. Dashboards personalizables y reportes automáticos para la toma de decisiones.',
      features: ['Dashboards personalizables', 'Informes automáticos', 'Análisis predictivo', 'Integración de datos']
    },
    {
      icon: Users,
      title: 'Sistema de Gestión de RRHH',
      description: 'Plataforma completa para la administración del talento humano. Gestiona nómina, asistencia, evaluaciones de desempeño y desarrollo profesional.',
      features: ['Gestión de nómina', 'Control de asistencia', 'Evaluaciones', 'Portal del empleado']
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="productos" className="py-20 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-3xl lg:text-5xl text-foreground">Nuestros Productos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Soluciones SaaS listas para implementar que se adaptan a las necesidades de tu negocio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">{product.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                        <span className="text-muted-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" onClick={scrollToContact} className="w-full">
                    Solicitar información
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
