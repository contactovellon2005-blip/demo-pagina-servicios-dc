import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, ListChecks, Wrench, Lightbulb, CheckCircle } from "lucide-react";
import Image from "next/image";

const servicePoints = [
    "**Instalaciones Eléctricas en Baja y Media Tensión:** Realizamos el montaje de sistemas eléctricos completos, incluyendo redes aéreas y subterráneas, así como la conversión entre ellas.",
    "**Montaje y Pruebas en Subestaciones Eléctricas:** Nos encargamos de la construcción, instalación y puesta en servicio de subestaciones eléctricas y celdas de media tensión, elementos cruciales para la transmisión y distribución de energía.",
    "**Servicios Especializados en Transformadores:** Ofrecemos el montaje, reparación, fabricación y suministro de transformadores de distribución y potencia (trifásicos y monofásicos, en aceite o secos), asegurando su óptimo rendimiento y cumplimiento de normativas como NTP 370.400 e IEC 60076.",
    "**Instalación y Ensamblaje de Tableros Eléctricos:** Diseñamos, fabricamos, ensamblamos, comisionamos y ponemos en marcha tableros eléctricos de control, fuerza e inteligentes, tanto generales como de distribución, cumpliendo con la norma NTP 370.012 (basada en IEC 61439).",
    "**Montaje de Líneas y Cables de Transmisión/Distribución:** Contamos con experiencia en el tendido y conexión de cables y líneas, así como en proyectos que requieren la gestión de redes, cableado y ducterías, tanto para media como baja tensión.",
    "**Sistemas Electromecánicos Auxiliares:** Incluimos el montaje de equipos como grupos electrógenos, sistemas de alimentación ininterrumpida (UPS) y estabilizadores de tensión.",
    "**Implementación de Sistemas de Seguridad:** Instalamos sistemas de puestas a tierra y soluciones de detección y extinción de incendios, esenciales para la protección de personas y activos en instalaciones eléctricas."
];

function formatText(text: string) {
    return text.split('**').map((part, index) =>
        index % 2 === 1 ? <strong key={index}>{part}</strong> : part
    );
}

const projects = [
    { title: "Automatización de Línea de Producción", customer: "Manufactura Apex", image: "https://picsum.photos/seed/project1/600/400", hint: "production line" },
    { title: "Actualización de Subestación Eléctrica", customer: "Energía Confiable S.A.", image: "https://picsum.photos/seed/project2/600/400", hint: "electrical substation" },
    { title: "Sistema de Control para Planta de Tratamiento", customer: "Aguas Claras Corp.", image: "https://picsum.photos/seed/project3/600/400", hint: "water treatment" },
];

const equipment = [
    { name: "Transformadores de Potencia", description: "Suministramos transformadores en aceite y secos, diseñados para una máxima eficiencia y fiabilidad.", image: "https://picsum.photos/seed/equipment-1/600/400", hint: "power transformer" },
    { name: "Celdas de Media Tensión", description: "Celdas modulares para distribución secundaria, compactas, seguras y adaptables a sus necesidades.", image: "https://picsum.photos/seed/equipment-2/600/400", hint: "switch gear" },
    { name: "Tableros de Control y Distribución", description: "Fabricamos tableros eléctricos a medida para control de motores, distribución de fuerza y automatización.", image: "https://picsum.photos/seed/equipment-3/600/400", hint: "electrical panel" },
    { name: "Grupos Electrógenos", description: "Soluciones de energía de respaldo confiables para garantizar la continuidad de sus operaciones críticas.", image: "https://picsum.photos/seed/equipment-4/600/400", hint: "diesel generator" },
    { name: "Bancos de Condensadores", description: "Equipos para la corrección del factor de potencia, mejorando la eficiencia energética y reduciendo costos.", image: "https://picsum.photos/seed/equipment-5/600/400", hint: "capacitor bank" },
    { name: "Subestaciones Compactas", description: "Soluciones 'plug and play' que integran transformador, celdas y tableros en un solo gabinete.", image: "https://picsum.photos/seed/equipment-6/600/400", hint: "compact substation" },
];

export default function IngenieriaElectricaPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <header className="text-center mb-12">
        <Zap className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline mt-4">
          Soluciones Eléctricas Avanzadas
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
          Soluciones innovadoras y seguras para los desafíos eléctricos de la industria moderna.
        </p>
      </header>

      <Tabs defaultValue="servicios" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="servicios">Montaje Electromecánico</TabsTrigger>
          <TabsTrigger value="proyectos">Proyectos</TabsTrigger>
          <TabsTrigger value="equipos">Equipos</TabsTrigger>
        </TabsList>
        <TabsContent value="servicios">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2"><Wrench />Servicios de Montaje Electromecánico</CardTitle>
              <CardDescription>En <strong>SERVICIOS INDUSTRIALES DC</strong>, nos especializamos en servicios y equipamientos electromecánicos, ofreciendo soluciones integrales para sus proyectos. Contamos con <strong>más de 17 años de experiencia</strong> y <strong>más de 15 homologaciones con clientes</strong>, lo que valida nuestras habilidades y conocimientos. Nuestro compromiso es brindar servicios de alta eficacia y eficiencia, utilizando <strong>tecnología de punta</strong> y garantizando el cumplimiento de los <strong>más altos estándares de seguridad</strong> y un firme <strong>respeto por el medio ambiente</strong>.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
               <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold tracking-tighter font-headline">Nuestra Especialización Integral</h3>
                        <p className="text-muted-foreground text-sm">
                            Como parte fundamental de nuestra oferta, nuestros servicios de montaje electromecánico abarcan una diversidad de proyectos esenciales para el sector industrial y energético. Nos enfocamos en soluciones que cubren desde el diseño hasta la puesta en marcha, incluyendo:
                        </p>
                         <div className="space-y-4">
                            {servicePoints.map((point, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                    <p className="text-xs text-muted-foreground">{formatText(point)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <Image
                            src="https://picsum.photos/seed/montaje-main/800/600"
                            alt="Montaje electromecánico"
                            width={800}
                            height={600}
                            className="rounded-xl object-cover shadow-lg"
                            data-ai-hint="electromechanical installation"
                        />
                    </div>
                </div>
                 <div className="bg-muted/50 p-6 rounded-lg">
                    <h3 className="text-xl font-bold tracking-tighter font-headline">Ingeniería y Soporte Técnico de Vanguardia</h3>
                    <p className="text-muted-foreground mt-2 text-sm">
                       Nuestros servicios se complementan con <strong>estudios eléctricos especializados</strong>, incluyendo análisis basados en simulaciones estáticas y dinámicas para flujo de carga, cortocircuito, selectividad de protecciones y calidad de energía, utilizando software avanzado como ETAP, MATLAB y DIgSILENT.
                    </p>
                    <p className="text-muted-foreground mt-2 text-sm">
                       Realizamos <strong>pruebas y puestas en servicio</strong> rigurosas para garantizar la operatividad y la conformidad con normativas nacionales e internacionales como IEC PUB 76, ITINTEC 370.002, NTP 370.400, e IEC 61439.
                    </p>
                </div>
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
              <CardTitle className="font-headline flex items-center gap-2"><Wrench />Equipamiento y Productos</CardTitle>
              <CardDescription>Suministramos una amplia gama de equipos eléctricos de alta calidad para satisfacer las demandas de la industria.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
               {equipment.map((item, index) => (
                <Card key={index} className="overflow-hidden transition-all hover:shadow-xl flex flex-col">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                    data-ai-hint={item.hint}
                  />
                  <CardHeader>
                    <CardTitle className="font-headline text-lg">{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
