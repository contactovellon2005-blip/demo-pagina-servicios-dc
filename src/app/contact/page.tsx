import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Ponte en Contacto
          </h1>
          <p className="max-w-[600px] text-muted-foreground md:text-xl">
            ¿Tienes un proyecto en mente o solo quieres saludar? Completa el siguiente formulario y nos pondremos en contacto contigo.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl mt-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
