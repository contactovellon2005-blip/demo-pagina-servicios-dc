import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
            Get in Touch
          </h1>
          <p className="max-w-[600px] text-muted-foreground md:text-xl">
            Have a project in mind or just want to say hello? Fill out the form below and we'll get back to you.
          </p>
        </div>
        <div className="mx-auto w-full max-w-2xl mt-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
