import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ListChecks, Wrench, Lightbulb, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function IngenieriaElectricaPage() {
  const services = [
    { title: "Diseño de Sistemas de Potencia", description: "Creación de sistemas robustos y eficientes para distribución de energía industrial." },
    { title: "Automatización y Control", description: "Implementación de PLC, HMI y sistemas SCADA para un control de procesos optimizado." },
    { title: "Modernización de Sistemas", description: "Actualización de equipos obsoletos para mejorar la eficiencia y seguridad." },
    { title: "Estudios de Calidad de Energía", description: "Análisis para identificar y corregir problemas como armónicos y factor de potencia." },
  ];

  const projects = [
    { title: "Automatización de Línea de Producción", customer: "Manufactura Apex", image: "https://picsum.photos/seed/project1/600/400", hint: "production line" },
    { title: "Actualización de Subestación Eléctrica", customer: "Energía Confiable S.A.", image: "https://picsum.photos/seed/project2/600/400", hint: "electrical substation" },
    { title: "Sistema de Control para Planta de Tratamiento", customer: "Aguas Claras Corp.", image: "https://picsum.photos/seed/project3/600/400", hint: "water treatment" },
  ];

  const equipment = [
    { name: "Analizador de Calidad de Energía Fluke", use: "Mediciones precisas de parámetros eléctricos." },
    { name: "Cámara Termográfica FLIR", use: "Detección de puntos calientes en tableros y equipos." },
    { name: "Software de Diseño ETAP", use: "Modelado y simulación de sistemas eléctricos de potencia." },
    { name: "Megóhmetro Digital", use: "Pruebas de resistencia de aislamiento en motores y cables." },
  ];

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <header className="text-center mb-12">
        <Zap className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline mt-4">
          Ingeniería Eléctrica Avanzada
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
          Soluciones innovadoras y seguras para los desafíos eléctricos de la industria moderna.
        </p>
      </header>

      <Tabs defaultValue="servicios" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="servicios">Servicios</TabsTrigger>
          <TabsTrigger value="proyectos">Proyectos</TabsTrigger>
          <TabsTrigger value="equipos">Equipos</TabsTrigger>
        </TabsList>
        <TabsContent value="servicios">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><ListChecks />Nuestros Servicios Eléctricos</CardTitle>
              <CardDescription>Ofrecemos una gama completa de servicios para garantizar la eficiencia y confiabilidad de sus sistemas eléctricos.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
              {services.map((service, index) => (
                <Card key={index} className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-xl font-headline flex items-center gap-3"><Lightbulb className="text-accent" />{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="proyectos">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Proyectos Destacados</CardTitle>
              <CardDescription>Casos de éxito que demuestran nuestra capacidad y experiencia.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Card key={index} className="overflow-hidden transition-all hover:shadow-xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={project.hint}
                  />
                  <CardContent className="p-4">
                    <h3 className="font-bold text-lg font-headline">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">Cliente: {project.customer}</p>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="equipos">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><Wrench />Equipamiento y Tecnología</CardTitle>
              <CardDescription>Utilizamos herramientas de última generación para diagnóstico y diseño.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {equipment.map((item, index) => (
                 <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-background">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                    <div>
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">{item.use}</p>
                    </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
