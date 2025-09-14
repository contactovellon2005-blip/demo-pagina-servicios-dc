import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench, CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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

export default function MontajeElectromecanicoPage() {
    return (
        <div className="container mx-auto py-12 px-4 md:px-6">
            <header className="text-center mb-12">
                <Wrench className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline mt-4">
                    Servicios de Montaje Electromecánico
                </h1>
                <p className="max-w-3xl mx-auto mt-4 text-muted-foreground md:text-xl">
                   En <strong>SERVICIOS INDUSTRIALES DC</strong>, nos especializamos en servicios y equipamientos electromecánicos, ofreciendo soluciones integrales para sus proyectos. Contamos con <strong>más de 17 años de experiencia</strong> y <strong>más de 15 homologaciones con clientes</strong>, lo que valida nuestras habilidades y conocimientos. Nuestro compromiso es brindar servicios de alta eficacia y eficiencia, utilizando <strong>tecnología de punta</strong> y garantizando el cumplimiento de los <strong>más altos estándares de seguridad</strong> y un firme <strong>respeto por el medio ambiente</strong>.
                </p>
            </header>

            <section id="especializacion" className="mb-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold tracking-tighter font-headline">Nuestra Especialización Integral en Montaje Electromecánico</h2>
                        <p className="text-muted-foreground">
                            Como parte fundamental de nuestra oferta, los servicios de <strong>montaje electromecánico</strong> de SERVICIOS INDUSTRIALES DC abarcan una diversidad de proyectos esenciales para el sector industrial y energético. Nos enfocamos en soluciones que cubren desde el diseño hasta la puesta en marcha, incluyendo:
                        </p>
                         <div className="space-y-4">
                            {servicePoints.map((point, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                    <p className="text-sm text-muted-foreground">{formatText(point)}</p>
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
            </section>

             <section id="ingenieria" className="mb-16 bg-card p-8 md:p-12 rounded-xl">
                 <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <Image
                            src="https://picsum.photos/seed/montaje-ingenieria/800/600"
                            alt="Ingeniería y soporte técnico"
                            width={800}
                            height={600}
                            className="rounded-xl object-cover shadow-lg"
                            data-ai-hint="engineering team meeting"
                        />
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-3xl font-bold tracking-tighter font-headline">Ingeniería y Soporte Técnico de Vanguardia</h2>
                        <p className="text-card-foreground/80">
                           Nuestros servicios se complementan con <strong>estudios eléctricos especializados</strong>, incluyendo análisis basados en simulaciones estáticas y dinámicas para flujo de carga, cortocircuito, selectividad de protecciones y calidad de energía, utilizando software avanzado como ETAP, MATLAB y DIgSILENT.
                        </p>
                        <p className="text-card-foreground/80">
                           Realizamos <strong>pruebas y puestas en servicio</strong> rigurosas para garantizar la operatividad y la conformidad con normativas nacionales e internacionales como IEC PUB 76, ITINTEC 370.002, NTP 370.400, e IEC 61439.
                        </p>
                    </div>
                </div>
            </section>

            <section className="text-center bg-primary text-primary-foreground py-12 px-6 rounded-xl">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">¿Listo para su Próximo Proyecto Electromecánico?</h2>
                <p className="mx-auto max-w-2xl md:text-xl mt-4">
                    Confíe en <strong>SERVICIOS INDUSTRIALES DC</strong> como su socio estratégico para soluciones electromecánicas confiables, eficientes y seguras.
                </p>
                <Button asChild size="lg" variant="secondary" className="mt-6 font-bold">
                    <Link href="/contact">¡Contáctenos para su próximo proyecto!</Link>
                </Button>
            </section>
        </div>
    );
}