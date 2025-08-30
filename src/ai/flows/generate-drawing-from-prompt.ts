'use server';
/**
 * @fileOverview An AI agent that generates a drawing based on a text prompt.
 *
 * - generateDrawing - A function that handles the drawing generation process.
 * - GenerateDrawingInput - The input type for the generateDrawing function.
 * - GenerateDrawingOutput - The return type for the generateDrawing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDrawingInputSchema = z.object({
  prompt: z.string().describe('A description of what the user wants to draw.'),
});
export type GenerateDrawingInput = z.infer<typeof GenerateDrawingInputSchema>;

const GenerateDrawingOutputSchema = z.object({
  drawingDataUri: z
    .string()
    .describe(
      'The generated drawing as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'      
    ),
});
export type GenerateDrawingOutput = z.infer<typeof GenerateDrawingOutputSchema>;

export async function generateDrawing(input: GenerateDrawingInput): Promise<GenerateDrawingOutput> {
  return generateDrawingFlow(input);
}

const generateDrawingFlow = ai.defineFlow(
  {
    name: 'generateDrawingFlow',
    inputSchema: GenerateDrawingInputSchema,
    outputSchema: GenerateDrawingOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: input.prompt,
    });

    if (!media) {
      throw new Error('No image was generated.');
    }

    return {drawingDataUri: media.url};
  }
);
