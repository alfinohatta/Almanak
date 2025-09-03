'use server';
/**
 * @fileOverview An AI agent that generates visualizations of AI Financial Agents executing DeFi and gaming strategies.
 *
 * - generateAIFinancialAgentVisualization - A function that generates a visualization of an AI Financial Agent.
 * - GenerateAIFinancialAgentVisualizationInput - The input type for the generateAIFinancialAgentVisualization function.
 * - GenerateAIFinancialAgentVisualizationOutput - The return type for the generateAIFinancialAgentVisualization function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateAIFinancialAgentVisualizationInputSchema = z.object({
  strategyDescription: z.string().describe('The description of the DeFi or gaming strategy being executed.'),
});
export type GenerateAIFinancialAgentVisualizationInput =
  z.infer<typeof GenerateAIFinancialAgentVisualizationInputSchema>;

const GenerateAIFinancialAgentVisualizationOutputSchema = z.object({
  visualization: z.string().describe('The data URI of the generated video visualization.'),
});
export type GenerateAIFinancialAgentVisualizationOutput =
  z.infer<typeof GenerateAIFinancialAgentVisualizationOutputSchema>;

export async function generateAIFinancialAgentVisualization(
  input: GenerateAIFinancialAgentVisualizationInput
): Promise<GenerateAIFinancialAgentVisualizationOutput> {
  return generateAIFinancialAgentVisualizationFlow(input);
}

const generateAIFinancialAgentVisualizationPrompt = ai.definePrompt({
  name: 'generateAIFinancialAgentVisualizationPrompt',
  input: {schema: GenerateAIFinancialAgentVisualizationInputSchema},
  output: {schema: GenerateAIFinancialAgentVisualizationOutputSchema},
  prompt: `You are an AI that generates video visualizations of AI Financial Agents executing DeFi and gaming strategies.

  Based on the strategy description, generate a video that realistically depicts the AI Financial Agent in action.

  Strategy Description: {{{strategyDescription}}}
  `,
});

const generateAIFinancialAgentVisualizationFlow = ai.defineFlow(
  {
    name: 'generateAIFinancialAgentVisualizationFlow',
    inputSchema: GenerateAIFinancialAgentVisualizationInputSchema,
    outputSchema: GenerateAIFinancialAgentVisualizationOutputSchema,
  },
  async input => {
    let { operation } = await ai.generate({
      model: 'googleai/veo-3.0-generate-preview',
      prompt: input.strategyDescription,
      config: {
        aspectRatio: '16:9',
        personGeneration: 'allow_all',
      },
    });

    if (!operation) {
      throw new Error('Expected the model to return an operation');
    }

    // Wait until the operation completes. Note that this may take some time, maybe even up to a minute. Design the UI accordingly.
    while (!operation.done) {
      operation = await ai.checkOperation(operation);
      // Sleep for 5 seconds before checking again.
      await new Promise(resolve => setTimeout(resolve, 5000));
    }

    if (operation.error) {
      throw new Error('failed to generate video: ' + operation.error.message);
    }

    const video = operation.output?.message?.content.find(p => !!p.media);
    if (!video) {
      throw new Error('Failed to find the generated video');
    }

    return {
      visualization: video.media!.url,
    };
  }
);
