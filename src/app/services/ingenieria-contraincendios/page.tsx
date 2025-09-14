import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Siren, Sprinkler, Wind, CookingPot, CheckCircle, Building, Factory } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function IngenieriaContraincendiosPage() {
  const services = [
    { 
      icon: Siren,
      title: "Sistemas de Detección y Alarma", 
      description: "Instalación de paneles de alarma, detectores de humo, temperatura y gases para una alerta temprana y eficaz." 
    },
    { 
      icon: Sprinkler,
      title: "Sistemas de Rociadores Automáticos", 
      description: "Diseño e implementación de sistemas de rociadores de agua y espuma para la supresión automática de incendios." 
    },
    { 
      icon: Wind,
      title: "Supresión con Agentes Limpios", 
      description: "Soluciones con gases como FM-200 y Novec 1230 para proteger equipos críticos y áreas sensibles sin dejar residuos." 
    },
    { 
      icon: CookingPot,
      title: "Sistemas de Extinción para Cocinas", 
      description: "Sistemas especializados para la supresión de incendios en cocinas comerciales e industriales." 
    },
  ];

  const benefits = [
    { title: "Cumplimiento Normativo", description: "Aseguramos que sus instalaciones cumplan con las normativas NFPA y locales." },
    { title: "Protección de Vidas y Activos", description: "Nuestros sistemas están diseñados para salvar vidas y minimizar daños materiales." },
    { title: "Continuidad del Negocio", description: "Reduzca el tiempo de inactividad y las pérdidas económicas tras un incidente." },
    { title: "Tranquilidad y Seguridad", description: "Confíe en un sistema robusto que protege su inversión 24/7." },
  ];

  const projects = [
    { title: "Sistema de Detección para Centro de Datos", customer: "Quantum Data", image: "https://picsum.photos/seed/fire-project1/600/400", hint: "data center" },
    { title: "Red de Rociadores en Almacén Logístico", customer: "Stellar Logistics", image: "https://picsum.photos/seed/fire-project2/600/400", hint: "warehouse interior" },
    { title: "Supresión con Agente Limpio en Sala Eléctrica", customer: "Apex Energy", image: "https://picsum.photos/seed/fire-project3/600/400", hint: "electrical room" },
  ];

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <header className="text-center mb-12">
        <ShieldCheck className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline mt-4">
          Ingeniería Contraincendios
        </h1>
        <p className="max-w-3xl mx-auto mt-4 text-muted-foreground md:text-xl">
          Diseñamos e implementamos sistemas integrales de protección contra incendios, salvaguardando vidas y activos con soluciones que cumplen con los más altos estándares de seguridad (NFPA).
        </p>
      </header>

      <section id="servicios" className="mb-16">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Nuestros Servicios de Ingeniería Contra Incendios</h2>
          <p className="max-w-2xl text-muted-foreground md:text-lg">Una gama completa de soluciones para cada necesidad de protección.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="h-full flex flex-col text-center items-center">
              <CardHeader>
                <div className="bg-primary/10 p-4 rounded-full mx-auto">
                    <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="beneficios" className="mb-16 bg-card p-8 md:p-12 rounded-xl">
         <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Beneficios de Nuestro Servicio</h2>
          <p className="max-w-2xl text-card-foreground/80 md:text-lg">Invertir en seguridad contra incendios es invertir en el futuro de su empresa.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-lg">{benefit.title}</h4>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <section id="proyectos" className="mb-16">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Proyectos Destacados</h2>
            <p className="max-w-2xl text-muted-foreground md:text-lg">Nuestra experiencia aplicada en diversos sectores industriales.</p>
        </div>
         <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
            <Card key={index} className="overflow-hidden transition-all hover:shadow-xl group">
                <div className="overflow-hidden">
                    <Image
                        src={project.image}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={project.hint}
                    />
                </div>
                <CardContent className="p-4">
                <h3 className="font-bold text-lg font-headline">{project.title}</h3>
                <p className="text-sm text-muted-foreground">Cliente: {project.customer}</p>
                </CardContent>
            </Card>
            ))}
        </div>
      </section>

      <section className="text-center bg-primary text-primary-foreground py-12 px-6 rounded-xl">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">¿Listo para Proteger su Inversión?</h2>
        <p className="mx-auto max-w-xl md:text-xl mt-4">
          Nuestro equipo de expertos está listo para evaluar sus necesidades y diseñar una solución a medida.
        </p>
        <Button asChild size="lg" variant="secondary" className="mt-6 font-bold">
          <Link href="/contact">Solicitar una Cotización</Link>
        </Button>
      </section>
    </div>
  );
}
