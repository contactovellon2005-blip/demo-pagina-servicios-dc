"use client";

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { recommendServices, RecommendServicesOutput } from '@/ai/flows/ai-service-recommendation';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { Separator } from './ui/separator';

const FormSchema = z.object({
  projectRequirements: z.string().min(50, {
    message: "Por favor, describe los requisitos de tu proyecto en al menos 50 caracteres.",
  }),
});

export function ServiceRecommender() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<RecommendServicesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      projectRequirements: "",
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    setError(null);
    setResult(null);
    startTransition(async () => {
      try {
        const recommendation = await recommendServices(data);
        setResult(recommendation);
      } catch (e) {
        setError("Ocurrió un error al obtener tu recomendación. Por favor, inténtalo de nuevo.");
      }
    });
  }

  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-4">
        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">Con tecnología de IA</div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Encuentra la Combinación de Servicios Perfecta</h2>
        <p className="text-muted-foreground md:text-xl">
          ¿No estás seguro por dónde empezar? Describe tu proyecto y nuestra IA analizará tus necesidades para recomendarte los mejores servicios para alcanzar tus objetivos.
        </p>
      </div>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Wand2 className="h-6 w-6 text-accent" />
            Recomendador de Servicios
          </CardTitle>
          <CardDescription>Introduce los detalles de tu proyecto a continuación.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projectRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Requisitos del Proyecto</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Ej: 'Necesitamos automatizar nuestra línea de empaque para aumentar la velocidad y reducir errores. Estamos interesados en robótica y un sistema de control de calidad...'"
                        className="min-h-[150px] resize-none"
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
                    Analizando...
                  </>
                ) : "Obtener Recomendación"}
              </Button>
            </form>
          </Form>

          {(result || error) && (
            <div className="mt-6">
              <Separator />
              <div className="mt-6">
                {error && <p className="text-sm text-destructive">{error}</p>}
                {result && (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg font-headline">Nuestra Recomendación</h3>
                    <div>
                      <h4 className="font-medium">Servicios Recomendados:</h4>
                      <p className="text-sm text-muted-foreground">{result.recommendedServices}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Justificación:</h4>
                      <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
