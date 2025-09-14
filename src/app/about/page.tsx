import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, Eye, Gem, Award, Lightbulb, BrainCircuit, Handshake, GitMerge, User } from 'lucide-react';

const teamMembers = [
  { name: "Carlos Rivas", role: "Director General" },
  { name: "Ana Fernández", role: "Jefa de Ingeniería" },
  { name: "Luis Mendoza", role: "Líder de Proyectos" },
  { name: "Sofía Acosta", role: "Especialista en IA" },
];

const differentiators = [
  {
    icon: Award,
    title: "Calidad",
    description: "Nos adherimos a los más altos estándares, garantizando que cada proyecto se complete con precisión y excelencia."
  },
  {
    icon: Lightbulb,
    title: "Innovación",
    description: "Buscamos constantemente soluciones creativas y tecnologías de vanguardia para resolver los desafíos más complejos."
  },
  {
    icon: BrainCircuit,
    title: "Experiencia",
    description: "Nuestro equipo posee un profundo conocimiento y una amplia experiencia en diversas disciplinas de la ingeniería."
  },
  {
    icon: Handshake,
    title: "Compromiso",
    description: "Estamos dedicados al éxito de nuestros clientes, construyendo relaciones a largo plazo basadas en la confianza y los resultados."
  },
  {
    icon: GitMerge,
    title: "Flexibilidad",
    description: "Nos adaptamos a las necesidades únicas de cada proyecto, ofreciendo soluciones personalizadas y un enfoque ágil."
  }
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <main className="flex-1">
        <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center text-center text-primary-foreground">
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
                  data-ai-hint="industrial plant"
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

        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block rounded-lg bg-secondary/20 px-3 py-1 text-sm text-accent font-medium">
                Nuestra Ventaja
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Lo que nos diferencia
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Nuestra dedicación a estos principios básicos asegura que entreguemos un valor excepcional en cada compromiso.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-5 mt-12">
              {differentiators.map((item) => (
                <Card key={item.title} className="text-center h-full flex flex-col items-center p-4 border-transparent shadow-none bg-transparent">
                   <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-headline">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
               <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">
                El Talento Detrás del Éxito
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Conoce a Nuestro Equipo
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed">
                Expertos apasionados y dedicados a impulsar la innovación en la industria.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 md:grid-cols-4 mt-12">
              {teamMembers.map((member, index) => (
                <div key={member.name} className="flex flex-col items-center text-center">
                   <div className="relative w-40 h-40 rounded-full overflow-hidden mb-4 shadow-lg">
                    <Image
                      src={`https://picsum.photos/seed/team-${index + 1}/200/200`}
                      alt={`Foto de ${member.name}`}
                      fill
                      className="object-cover"
                      data-ai-hint="professional portrait"
                    />
                  </div>
                  <h3 className="text-lg font-bold font-headline">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container text-center px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">¿Interesado en unirte a nuestro equipo?</h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl mt-4">
              Siempre estamos buscando personas talentosas y apasionadas. Explora nuestras oportunidades o contáctanos para saber más.
            </p>
            <Button asChild size="lg" className="mt-6 font-bold">
              <Link href="/contact">Ponte en Contacto</Link>
            </Button>
          </div>
        </section>

      </main>
    </div>
  );
}
