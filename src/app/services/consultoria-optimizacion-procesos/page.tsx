import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Cog, TrendingUp, Zap, Shield, Recycle, GraduationCap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const consultingServices = [
    {
        title: "Auditorías y Diagnósticos Energéticos Avanzados",
        description: "Análisis sistemáticos para comprender y mejorar su desempeño energético, identificando oportunidades de ahorro y reducción de impactos ambientales.",
        details: [
            "Auditorías Tipo 1, 2 y 3 con análisis económico-financiero.",
            "Identificación y priorización de oportunidades de mejora.",
            "Control de máxima demanda y optimización de sistemas.",
            "Uso de analizadores de redes, termómetros, luxómetros, etc."
        ]
    },
    {
        title: "Optimización de Operación y Mantenimiento",
        description: "Ofrecemos consultoría para un futuro más eficiente y eco-responsable, extendiendo la vida útil de sus equipos.",
        details: [
            "Asesoría en autogeneración con energías renovables.",
            "Cumplimiento normativo del Esquema de Rechazo Automático de Carga (ERACMF).",
            "Mantenimiento preventivo y predictivo 24/7/365.",
            "Regeneración de aceite dieléctrico en transformadores."
        ]
    },
    {
        title: "Estudios Eléctricos y de Potencia Especializados",
        description: "Desarrollamos análisis basados en simulaciones estáticas y dinámicas para optimizar el rendimiento y la estabilidad de sus sistemas.",
        details: [
            "Estudios de flujo de carga, cortocircuito, y estabilidad.",
            "Coordinación de protecciones, calidad de energía y arco eléctrico.",
            "Uso de software de vanguardia como ETAP, MATLAB y DIgSILENT.",
            "Optimización de diseños con DIRED-CAD para reducir costos."
        ]
    },
    {
        title: "Asesoría en Digitalización y Automatización Industrial",
        description: "Diseñamos e implementamos proyectos orientados a la transformación digital y la Industria 4.0.",
        details: [
            "Soluciones para control y monitoreo de energía en tiempo real.",
            "Optimización de la eficiencia y control de costos energéticos.",
            "Aplicación de la norma IEC 61850 para automatización de subestaciones.",
            "Mejora en la comunicación e intercambio de datos."
        ]
    },
];

const benefits = [
    { icon: TrendingUp, text: "Reducción Significativa de Costos Operativos y Energéticos." },
    { icon: Zap, text: "Mejora de la Eficiencia y Fiabilidad de sus instalaciones." },
    { icon: Cog, text: "Optimización en el Diseño y Ejecución de Proyectos." },
    { icon: Shield, text: "Cumplimiento de Normativas Nacionales e Internacionales." },
    { icon: Recycle, text: "Contribución a la Sostenibilidad Ambiental." },
    { icon: GraduationCap, text: "Capacitación y Transferencia de Conocimientos para su personal." },
];

function formatText(text: string) {
    return text.split('**').map((part, index) =>
        index % 2 === 1 ? <strong key={index} className="text-primary">{part}</strong> : part
    );
}

export default function ConsultoriaOptimizacionPage() {
    return (
        <div className="container mx-auto py-12 px-4 md:px-6">
            <header className="text-center mb-12">
                <Cog className="mx-auto h-12 w-12 text-primary" />
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline mt-4">
                    Ahorro y Productividad Energética
                </h1>
                <p className="max-w-3xl mx-auto mt-4 text-muted-foreground md:text-xl">
                    Maximizando su Eficiencia Energética y Operativa para asegurar la eficiencia, confiabilidad y sostenibilidad de sus operaciones.
                </p>
            </header>

            <section id="intro" className="mb-16">
                <Card className="bg-background">
                    <CardContent className="p-6 md:p-8">
                         <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-4">
                                <h2 className="text-3xl font-bold tracking-tighter font-headline">Maximizando su Eficiencia Energética y Operativa</h2>
                                <p className="text-muted-foreground">
                                    En un entorno industrial y energético en constante evolución, la optimización de procesos es fundamental para asegurar la <strong>eficiencia, confiabilidad y sostenibilidad</strong> de sus operaciones. Ofrecemos servicios especializados de consultoría para identificar, analizar e implementar mejoras significativas en sus sistemas eléctricos y electromecánicos, garantizando un rendimiento óptimo y una reducción de costos.
                                </p>
                            </div>
                            <div>
                                <Image
                                    src="https://picsum.photos/seed/consulting-main/800/600"
                                    alt="Optimización de procesos"
                                    width={800}
                                    height={600}
                                    className="rounded-xl object-cover shadow-lg"
                                    data-ai-hint="process optimization chart"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </section>

            <section id="servicios" className="mb-16">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Nuestros Servicios de Consultoría Integral</h2>
                </div>
                <div className="space-y-8">
                    {consultingServices.map((service, index) => (
                        <Card key={index} className="overflow-hidden">
                            <CardHeader>
                                <CardTitle className="font-headline">{service.title}</CardTitle>
                                <CardDescription>{service.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {service.details.map((detail, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                            <span className="text-sm text-muted-foreground">{formatText(detail)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            <section id="beneficios" className="mb-16 bg-card p-8 md:p-12 rounded-xl">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Beneficios Clave para su Empresa</h2>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <benefit.icon className="h-8 w-8 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <p className="text-muted-foreground">{benefit.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="text-center bg-primary text-primary-foreground py-12 px-6 rounded-xl">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Transforme sus Procesos Hoy</h2>
                <p className="mx-auto max-w-xl md:text-xl mt-4">
                    Confíe en nuestra experiencia y tecnología para convertir cada desafío en una oportunidad para un crecimiento más inteligente y rentable.
                </p>
                <Button asChild size="lg" variant="secondary" className="mt-6 font-bold">
                    <Link href="/contact">¡Contáctenos para una consultoría personalizada!</Link>
                </Button>
            </section>
        </div>
    );
}
