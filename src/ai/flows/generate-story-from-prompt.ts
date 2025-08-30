'use server';
/**
 * @fileOverview An AI agent that generates a story from a prompt.
 *
 * - generateStoryFromPrompt - A function that handles the story generation process.
 * - GenerateStoryFromPromptInput - The input type for the generateStoryFromPrompt function.
 * - GenerateStoryFromPromptOutput - The return type for the generateStoryFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStoryFromPromptInputSchema = z.string().describe('A description of the story.');
export type GenerateStoryFromPromptInput = z.infer<typeof GenerateStoryFromPromptInputSchema>;

const GenerateStoryFromPromptOutputSchema = z.string().describe('The generated story.');
export type GenerateStoryFromPromptOutput = z.infer<typeof GenerateStoryFromPromptOutputSchema>;

export async function generateStoryFromPrompt(input: GenerateStoryFromPromptInput): Promise<GenerateStoryFromPromptOutput> {
  return generateStoryFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStoryFromPromptPrompt',
  input: {schema: GenerateStoryFromPromptInputSchema},
  output: {schema: GenerateStoryFromPromptOutputSchema},
  prompt: `You are a children's story writer. Please write a short story based on the following description: {{{$input}}}`,
});

const generateStoryFromPromptFlow = ai.defineFlow(
  {
    name: 'generateStoryFromPromptFlow',
    inputSchema: GenerateStoryFromPromptInputSchema,
    outputSchema: GenerateStoryFromPromptOutputSchema,
  },
  async input => {
    const {text} = await ai.generate({
      prompt: `You are a children's story writer. Please write a short story based on the following description: ${input}`
    });
    return text!;
  }
);
