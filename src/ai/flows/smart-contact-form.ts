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
  name: z.string().describe('The name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  message: z.string().describe('The message from the user.'),
});
export type SmartContactFormInput = z.infer<typeof SmartContactFormInputSchema>;

const SmartContactFormOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the input is valid or not.'),
  category: z.string().describe('The category of the message.'),
  reason: z.string().describe('The reason for the category.'),
});
export type SmartContactFormOutput = z.infer<typeof SmartContactFormOutputSchema>;

export async function smartContactForm(input: SmartContactFormInput): Promise<SmartContactFormOutput> {
  return smartContactFormFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartContactFormPrompt',
  input: {schema: SmartContactFormInputSchema},
  output: {schema: SmartContactFormOutputSchema},
  prompt: `You are an AI assistant that validates and categorizes contact form messages.

  Determine if the message is valid and categorize the message based on the content.
  If the message is invalid, explain why in the reason field.

  Name: {{{name}}}
  Email: {{{email}}}
  Message: {{{message}}}

  Return a JSON object with the following format:
  {
    "isValid": boolean,
    "category": string, // e.g., "Sales", "Support", "General Inquiry"
    "reason": string // e.g., "Valid", "Invalid email", "Inappropriate content"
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
