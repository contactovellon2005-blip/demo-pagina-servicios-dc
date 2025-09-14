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
    message: "Please describe your project requirements in at least 50 characters.",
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
        setError("An error occurred while getting your recommendation. Please try again.");
      }
    });
  }

  return (
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div className="space-y-4">
        <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium">AI-Powered</div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Find the Perfect Service Combination</h2>
        <p className="text-muted-foreground md:text-xl">
          Not sure where to start? Describe your project, and our AI will analyze your needs to recommend the best services to achieve your goals.
        </p>
      </div>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Wand2 className="h-6 w-6 text-accent" />
            Service Recommender
          </CardTitle>
          <CardDescription>Enter your project details below.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="projectRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Requirements</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'We need to automate our packaging line to increase speed and reduce errors. We're interested in robotics and a quality control system...'"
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
                    Analyzing...
                  </>
                ) : "Get Recommendation"}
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
                    <h3 className="font-semibold text-lg font-headline">Our Recommendation</h3>
                    <div>
                      <h4 className="font-medium">Recommended Services:</h4>
                      <p className="text-sm text-muted-foreground">{result.recommendedServices}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">Reasoning:</h4>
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
