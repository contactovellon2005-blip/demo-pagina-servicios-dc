import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    slug: 'mejores-practicas-mantenimiento-industrial',
    title: 'Mejores Prácticas en Mantenimiento Industrial Moderno',
    description: 'Explora las estrategias y tecnologías que están revolucionando el mantenimiento industrial, desde el análisis predictivo hasta la implementación de IoT.',
    author: 'Carlos Rivas',
    authorRole: 'Director General',
    avatar: 'https://picsum.photos/seed/team-1/40/40',
    date: '15 de Julio, 2024',
    image: 'https://picsum.photos/seed/blog1/600/400',
    imageHint: 'industrial maintenance',
  },
  {
    slug: 'automatizacion-robotica-eficiencia',
    title: 'Cómo la Automatización Robótica Dispara la Eficiencia',
    description: 'Un análisis profundo sobre cómo la automatización y la robótica pueden optimizar tus líneas de producción, reducir errores y mejorar la seguridad.',
    author: 'Ana Fernández',
    authorRole: 'Jefa de Ingeniería',
    avatar: 'https://picsum.photos/seed/team-2/40/40',
    date: '10 de Julio, 2024',
    image: 'https://picsum.photos/seed/blog2/600/400',
    imageHint: 'robotic arm',
  },
  {
    slug: 'futuro-ingenieria-electrica',
    title: 'El Futuro de la Ingeniería Eléctrica en la Industria 4.0',
    description: 'Descubre las tendencias clave en ingeniería eléctrica, incluyendo redes inteligentes, almacenamiento de energía y sistemas de gestión avanzados.',
    author: 'Luis Mendoza',
    authorRole: 'Líder de Proyectos',
    avatar: 'https://picsum.photos/seed/team-3/40/40',
    date: '5 de Julio, 2024',
    image: 'https://picsum.photos/seed/blog3/600/400',
    imageHint: 'electrical panel',
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline">
          Nuestro Blog
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
          Ideas, tendencias y conocimientos del mundo de la ingeniería industrial y la tecnología.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
            <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl h-full">
                <Image
                  src={post.image}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-56 object-cover"
                  data-ai-hint={post.imageHint}
                />
              <CardHeader>
                <CardTitle className="font-headline text-xl leading-tight group-hover:text-primary transition-colors">
                  {post.title}
                </CardTitle>
                <CardDescription className="pt-2">{post.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow" />
              <CardFooter className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={post.avatar} alt={post.author} />
                    <AvatarFallback>{post.author.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-sm">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.date}</p>
                  </div>
                </div>
                <div className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight />
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
