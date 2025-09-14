import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, Scissors, Settings, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const features = [
    { title: "Acabados de Alta Calidad", description: "Cortes limpios y superficies lisas, minimizando la necesidad de post-procesamiento." },
    { title: "Precisión Milimétrica", description: "Tolerancias ajustadas que aseguran la perfecta compatibilidad de las piezas." },
    { title: "Versatilidad de Materiales", description: "Capacidad para cortar una amplia gama de metales con diferentes espesores." },
    { title: "Optimización de Material", description: "Software avanzado para anidamiento (nesting) que maximiza el uso de la plancha y reduce el desperdicio." },
];

const materials = ["Acero al Carbono", "Acero Inoxidable", "Aluminio", "Cobre", "Bronce"];

const projects = [
    { title: "Componentes para Maquinaria", image: "https://picsum.photos/seed/laser-project1/600/400", hint: "metal machinery parts" },
    { title: "Paneles Decorativos Metálicos", image: "https://picsum.photos/seed/laser-project2/600/400", hint: "decorative metal panel" },
    { title: "Señalética Corporativa", image: "https://picsum.photos/seed/laser-project3/600/400", hint: "corporate metal sign" },
];

const techSpecs = [
    { spec: "Área de trabajo (X-Y)", value: "3000 x 1500 mm" },
    { spec: "Potencia del láser", value: "Hasta 6 kW" },
    { spec: "Espesor máx. Acero Carbono", value: "25 mm" },
    { spec: "Espesor máx. Acero Inoxidable", value: "20 mm" },
    { spec: "Espesor máx. Aluminio", value: "16 mm" },
    { spec: "Tolerancia de corte", value: "± 0.1 mm" },
];

export default function CorteLaserPlanchaPage() {
    return (
        <div className="container mx-auto py-12 px-4 md:px-6">
            <header className="text-center mb-12">
                <Scissors className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline mt-4">
                    Corte Láser en Plancha
                </h1>
                <p className="max-w-3xl mx-auto mt-4 text-muted-foreground md:text-xl">
                    Precisión, velocidad y calidad inigualables para sus proyectos más exigentes con nuestra tecnología de corte láser de última generación.
                </p>
            </header>

            <section id="descripcion" className="mb-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tighter font-headline">Corte de Alta Precisión para la Industria</h2>
                        <p className="text-muted-foreground">
                            Nuestro servicio de corte láser utiliza tecnología de fibra óptica para cortar planchas de diversos metales con una precisión y velocidad excepcionales. Este proceso, controlado por computadora (CNC), garantiza la repetibilidad y la exactitud en cada pieza, desde prototipos únicos hasta producción en serie.
                        </p>
                        <p className="text-muted-foreground">
                            La zona afectada por el calor es mínima, lo que preserva las propiedades del material y resulta en bordes de corte de alta calidad que a menudo no requieren trabajo de acabado adicional.
                        </p>
                    </div>
                    <div>
                        <Image
                            src="https://picsum.photos/seed/laser-main/800/600"
                            alt="Máquina de corte láser"
                            width={800}
                            height={600}
                            className="rounded-xl object-cover shadow-lg"
                            data-ai-hint="laser cutting machine"
                        />
                    </div>
                </div>
            </section>

            <section id="caracteristicas" className="mb-16">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Características de Nuestro Servicio</h2>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <Card key={index} className="h-full flex flex-col text-center items-center p-4 bg-card">
                            <CardHeader className="items-center">
                                <div className="bg-primary/10 p-4 rounded-full">
                                    <Award className="h-8 w-8 text-primary" />
                                </div>
                                <CardTitle className="font-headline mt-4 text-lg">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground text-sm">{feature.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
            
            <section id="materiales" className="mb-16">
                 <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Materiales que Trabajamos</h2>
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                    {materials.map((material) => (
                         <div key={material} className="flex items-center gap-2 bg-muted p-3 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span className="font-medium text-muted-foreground">{material}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section id="proyectos" className="mb-16">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Proyectos Realizados</h2>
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
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

             <section id="especificaciones" className="mb-16">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline flex items-center gap-3"><Settings/>Especificaciones Técnicas</h2>
                </div>
                 <Card className="max-w-2xl mx-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[60%]">Característica</TableHead>
                                <TableHead>Valor</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {techSpecs.map((spec) => (
                                <TableRow key={spec.spec}>
                                    <TableCell className="font-medium">{spec.spec}</TableCell>
                                    <TableCell>{spec.value}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Card>
            </section>

            <section className="text-center bg-primary text-primary-foreground py-12 px-6 rounded-xl">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">¿Tienes un Diseño Listo para Cortar?</h2>
                <p className="mx-auto max-w-xl md:text-xl mt-4">
                    Envíanos tus archivos (DXF, DWG) y te proporcionaremos una cotización precisa y rápida.
                </p>
                <Button asChild size="lg" variant="secondary" className="mt-6 font-bold">
                    <Link href="/contact">Solicitar Cotización</Link>
                </Button>
            </section>
        </div>
    );
}
