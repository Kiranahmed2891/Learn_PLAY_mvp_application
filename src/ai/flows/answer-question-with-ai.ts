'use server';

/**
 * @fileOverview A flow that answers questions from children using AI.
 *
 * - answerQuestionWithAI - A function that answers a question using AI.
 * - AnswerQuestionWithAIInput - The input type for the answerQuestionWithAI function.
 * - AnswerQuestionWithAIOutput - The return type for the answerQuestionWithAI function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionWithAIInputSchema = z.object({
  question: z.string().describe('The question to answer.'),
});
export type AnswerQuestionWithAIInput = z.infer<typeof AnswerQuestionWithAIInputSchema>;

const AnswerQuestionWithAIOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerQuestionWithAIOutput = z.infer<typeof AnswerQuestionWithAIOutputSchema>;

export async function answerQuestionWithAI(input: AnswerQuestionWithAIInput): Promise<AnswerQuestionWithAIOutput> {
  return answerQuestionWithAIFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionWithAIPrompt',
  input: {schema: AnswerQuestionWithAIInputSchema},
  output: {schema: AnswerQuestionWithAIOutputSchema},
  prompt: `You are a friendly AI assistant for children. Answer the following question in a way that is easy for a child to understand. Use Urdu and English words in the answer.

Question: {{{question}}}`,
});

const answerQuestionWithAIFlow = ai.defineFlow(
  {
    name: 'answerQuestionWithAIFlow',
    inputSchema: AnswerQuestionWithAIInputSchema,
    outputSchema: AnswerQuestionWithAIOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
