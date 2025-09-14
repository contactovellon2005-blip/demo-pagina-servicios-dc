import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Eye, Gem } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white">
          <Image
            src="https://picsum.photos/seed/about-hero/1200/600"
            alt="Nuestro equipo"
            fill
            className="object-cover -z-10"
            data-ai-hint="team work"
          />
          <div className="absolute inset-0 bg-black/50 -z-10" />
          <div className="container px-4 md:px-6 z-10">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline drop-shadow-lg">
              Sobre Nosotros
            </h1>
            <p className="max-w-[700px] mx-auto text-lg text-primary-foreground/90 md:text-xl drop-shadow-md mt-4">
              Comprometidos con la excelencia y la innovación en cada proyecto.
            </p>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-4">
                <div className="inline-block rounded-lg bg-secondary/20 px-3 py-1 text-sm text-accent font-medium">
                  Nuestra Esencia
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                  Ingeniería que Transforma Industrias
                </h2>
                <p className="text-muted-foreground md:text-xl/relaxed">
                  En SERVICIOS INDUSTRIALES DC, combinamos décadas de experiencia en ingeniería con una pasión por la innovación para ofrecer soluciones que no solo resuelven problemas complejos, sino que también impulsan el progreso de nuestros clientes. Creemos en construir relaciones sólidas basadas en la confianza, la calidad y los resultados medibles.
                </p>
              </div>
              <div className="flex items-center justify-center">
                 <Image
                  src="https://picsum.photos/seed/about-passion/600/600"
                  alt="Ingeniería"
                  width={500}
                  height={500}
                  className="rounded-xl object-cover shadow-lg"
                  data-ai-hint="engineering passion"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-3">
              <Card className="h-full flex flex-col">
                <CardHeader className="items-center text-center">
                  <div className="bg-primary/10 p-4 rounded-full">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Misión</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Proveer soluciones de ingeniería innovadoras y de alta calidad que superen las expectativas de nuestros clientes, impulsando la eficiencia, la seguridad y la sostenibilidad en sus operaciones industriales.
                  </p>
                </CardContent>
              </Card>
              <Card className="h-full flex flex-col">
                <CardHeader className="items-center text-center">
                   <div className="bg-primary/10 p-4 rounded-full">
                    <Eye className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Visión</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">
                    Ser la empresa de consultoría y servicios de ingeniería líder en la región, reconocida por nuestra excelencia técnica, nuestro compromiso con la innovación y nuestra capacidad para transformar los desafíos industriales en oportunidades de crecimiento.
                  </p>
                </CardContent>
              </Card>
              <Card className="h-full flex flex-col">
                <CardHeader className="items-center text-center">
                   <div className="bg-primary/10 p-4 rounded-full">
                    <Gem className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Valores</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="text-muted-foreground text-center list-none space-y-2">
                        <li><strong>Integridad:</strong> Actuar con honestidad y transparencia.</li>
                        <li><strong>Excelencia:</strong> Buscar la máxima calidad en todo lo que hacemos.</li>
                        <li><strong>Innovación:</strong> Fomentar la creatividad y la mejora continua.</li>
                        <li><strong>Colaboración:</strong> Trabajar en equipo con clientes y socios.</li>
                        <li><strong>Compromiso:</strong> Dedicación a los objetivos de nuestros clientes.</li>
                    </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
