"use client";

import { useState, useTransition } from 'react';
import { summarizeContent, SummarizeContentOutput } from '@/ai/flows/content-summarization';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { Loader2 } from 'lucide-react';

export function Summarizer({ text }: { text: string }) {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<SummarizeContentOutput | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSummarize = () => {
    startTransition(async () => {
      const result = await summarizeContent({ text });
      setSummary(result);
    });
  };

  const onOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      setSummary(null);
      handleSummarize();
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="link" className="mt-4 mx-auto" onClick={(e) => e.stopPropagation()}>
          Ver Detalles y Resumen
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Detalles del Contenido</DialogTitle>
          <DialogDescription>
            Resumen generado por IA y descripción completa.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg font-headline">Resumen IA</h3>
            {isPending ? (
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generando resumen...</span>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic border-l-4 border-accent pl-4 py-2 bg-accent/10">
                {summary?.summary}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-lg font-headline">Descripción Completa</h3>
            <p className="text-sm text-muted-foreground">{text}</p>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cerrar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
