"use client";

import Link from 'next/link';
import { Twitter, Github, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Logo } from './logo';

export function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-primary" />
              <p className="text-base font-bold font-headline">SERVICIOS INDUSTRIALES DC</p>
            </div>
             <p className="text-sm text-muted-foreground">© {currentYear} Todos los derechos reservados.</p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold font-headline text-lg">Contacto</h4>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">Av. Industrial 123, Parque Industrial, Lima, Perú</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">+51 966 252 266</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">ventas@corporacion-dc.com</p>
            </div>
          </div>
          
          <div className="space-y-3">
             <h4 className="font-semibold font-headline text-lg">Navegación</h4>
             <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
                <Link href="/about" className="hover:text-primary transition-colors">Nosotros</Link>
                <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
                <Link href="/contact" className="hover:text-primary transition-colors">Contacto</Link>
             </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold font-headline text-lg">Síguenos</h4>
            <div className="flex items-center gap-4">
              <Link href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" aria-label="GitHub" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-6 w-6" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
