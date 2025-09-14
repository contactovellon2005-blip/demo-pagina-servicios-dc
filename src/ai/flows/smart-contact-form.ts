'use server';

/**
 * @fileOverview A smart contact form AI agent that validates and categorizes user input.
 *
 * - smartContactForm - A function that handles the contact form process.
 * - SmartContactFormInput - The input type for the smartContactForm function.
 * - SmartContactFormOutput - The return type for the smartContactForm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartContactFormInputSchema = z.object({
  name: z.string().describe('El nombre del usuario.'),
  email: z.string().email().describe('La dirección de correo electrónico del usuario.'),
  message: z.string().describe('El mensaje del usuario.'),
});
export type SmartContactFormInput = z.infer<typeof SmartContactFormInputSchema>;

const SmartContactFormOutputSchema = z.object({
  isValid: z.boolean().describe('Si la entrada es válida o no.'),
  category: z.string().describe('La categoría del mensaje.'),
  reason: z.string().describe('La razón de la categoría.'),
});
export type SmartContactFormOutput = z.infer<typeof SmartContactFormOutputSchema>;

export async function smartContactForm(input: SmartContactFormInput): Promise<SmartContactFormOutput> {
  return smartContactFormFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartContactFormPrompt',
  input: {schema: SmartContactFormInputSchema},
  output: {schema: SmartContactFormOutputSchema},
  prompt: `Eres un asistente de IA que valida y categoriza los mensajes de un formulario de contacto.

  Determina si el mensaje es válido y clasifícalo según su contenido.
  Si el mensaje no es válido, explica por qué en el campo de la razón.

  Nombre: {{{name}}}
  Correo Electrónico: {{{email}}}
  Mensaje: {{{message}}}

  Devuelve un objeto JSON con el siguiente formato:
  {
    "isValid": boolean,
    "category": string, // e.g., "Ventas", "Soporte", "Consulta General"
    "reason": string // e.g., "Válido", "Correo electrónico no válido", "Contenido inapropiado"
  }`,
});

const smartContactFormFlow = ai.defineFlow(
  {
    name: 'smartContactFormFlow',
    inputSchema: SmartContactFormInputSchema,
    outputSchema: SmartContactFormOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
