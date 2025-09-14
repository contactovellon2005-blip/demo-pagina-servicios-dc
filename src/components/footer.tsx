"use client";

import Link from 'next/link';
import { Facebook, Linkedin, MapPin, Phone, Mail, Youtube } from 'lucide-react';
import { services } from '@/lib/placeholder-data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 mb-8">
          
          <div className="space-y-3">
            <h4 className="font-semibold font-headline text-lg">Contacto</h4>
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">Av. la Mar Nro. 226 -Ate-Lima</p>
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

          <div className="space-y-3 md:col-span-2">
            <h4 className="font-semibold font-headline text-lg">Ubicación</h4>
            <div className="aspect-video overflow-hidden rounded-lg">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.9996547141527!2d-76.9641084888993!3d-12.055007042571217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c7db32941f4f%3A0x94b2cada4db9cf13!2sCORPORACION%20DC%20SCRL!5e0!3m2!1ses!2spe!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de CORPORACION DC SCRL"
                ></iframe>
            </div>
             <div className="flex items-center gap-4 mt-8">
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
                © {currentYear} Todos los derechos reservados.
            </p>
        </div>
      </div>
    </footer>
  );
}
