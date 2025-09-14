"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { smartContactForm } from '@/ai/flows/smart-contact-form';
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Send, CheckCircle2 } from 'lucide-react';

const FormSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
  email: z.string().email("Por favor, introduce una dirección de correo electrónico válida."),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres."),
});

export function ContactForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    setIsSuccess(false);
    startTransition(async () => {
      try {
        const result = await smartContactForm(data);
        if (result.isValid) {
          toast({
            title: "¡Mensaje Enviado!",
            description: `Gracias, ${data.name}. Hemos recibido tu mensaje (clasificado como: ${result.category}) y nos pondremos en contacto en breve.`,
          });
          form.reset();
          setIsSuccess(true);
        } else {
          toast({
            variant: "destructive",
            title: "Error de Validación",
            description: result.reason || "El sistema de IA no pudo validar tu mensaje. Por favor, revísalo e inténtalo de nuevo.",
          });
        }
      } catch (e) {
        toast({
          variant: "destructive",
          title: "Fallo en el Envío",
          description: "Ocurrió un error inesperado. Por favor, inténtalo de nuevo más tarde.",
        });
      }
    });
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Contáctanos</CardTitle>
        <CardDescription>Normalmente respondemos en 24 horas.</CardDescription>
      </CardHeader>
      <CardContent>
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
             <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full">
                <CheckCircle2 className="w-8 h-8 text-green-500 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold font-headline">¡Gracias!</h3>
            <p className="text-muted-foreground">Tu mensaje ha sido enviado con éxito.</p>
            <Button onClick={() => setIsSuccess(false)}>Enviar Otro Mensaje</Button>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo Electrónico</FormLabel>
                    <FormControl>
                      <Input placeholder="john.doe@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mensaje</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        className="min-h-[120px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending} className="w-full">
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Mensaje
                  </>
                )}
              </Button>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
