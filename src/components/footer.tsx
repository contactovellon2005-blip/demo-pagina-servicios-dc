"use client";

import Link from 'next/link';
import { Facebook, Linkedin, MapPin, Phone, Mail, Youtube } from 'lucide-react';
import { useState, useEffect } from 'react';
import { services } from '@/lib/placeholder-data';

export function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 mb-8">
          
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
             <h4 className="font-semibold font-headline text-lg">Unidades de Negocio</h4>
             <div className="flex flex-col space-y-2 text-sm text-muted-foreground">
                {services.map((service) => (
                    <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="hover:text-primary transition-colors"
                    >
                    {service.title}
                    </Link>
                ))}
             </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold font-headline text-lg">Redes Sociales</h4>
            <div className="flex items-center gap-4">
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link href="#" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="h-6 w-6" />
              </Link>
            </div>
          </div>

        </div>
        <div className="border-t pt-6 flex flex-col items-center justify-center">
            <p className="text-sm text-muted-foreground">
                © 2025 Todos los derechos reservados.
            </p>
        </div>
      </div>
    </footer>
  );
}
