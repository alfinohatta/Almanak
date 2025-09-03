'use server';

import { generateAIFinancialAgentVisualization } from '@/ai/flows/generate-ai-financial-agent-visualization';
import { z } from 'zod';

const formSchema = z.object({
  strategyDescription: z.string().min(20, {
    message: 'Please describe the strategy in at least 20 characters.',
  }),
});

export type FormState = {
  videoUrl?: string | null;
  error?: string | null;
  message?: string | null;
};

export async function handleGenerateVisualization(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    strategyDescription: formData.get('strategyDescription'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.strategyDescription?.[0],
    };
  }

  try {
    const result = await generateAIFinancialAgentVisualization({
      strategyDescription: validatedFields.data.strategyDescription,
    });
    if (result.visualization) {
      return { videoUrl: result.visualization, message: "Visualization generated successfully." };
    }
    return { error: 'Failed to generate visualization.' };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unexpected error occurred while generating the video.' };
  }
}
