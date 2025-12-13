'use server';

/**
 * @fileOverview Generates motion animation options based on DeFi category content.
 *
 * - generateDeFiAnimationOptions - A function that generates DeFi animation options.
 * - GenerateDeFiAnimationOptionsInput - The input type for the generateDeFiAnimationOptions function.
 * - GenerateDeFiAnimationOptionsOutput - The return type for the generateDeFiAnimationOptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDeFiAnimationOptionsInputSchema = z.object({
  defiCategoryContent: z
    .string()
    .describe('The content of the DeFi category for which to generate animations.'),
  animationStylePreferences: z
    .string()
    .optional()
    .describe('Optional preferences for the animation style (e.g., futuristic, minimalist).'),
  numberOfOptions: z
    .number()
    .min(1)
    .max(5)
    .default(3)
    .describe('The number of animation options to generate.'),
});
export type GenerateDeFiAnimationOptionsInput = z.infer<typeof GenerateDeFiAnimationOptionsInputSchema>;

const GenerateDeFiAnimationOptionsOutputSchema = z.object({
  animationOptions: z.array(
    z.object({
      description: z.string().describe('A description of the animation option.'),
      instructions: z.string().describe('Instructions on how to create the animation.'),
    })
  ).describe('An array of animation options.'),
});
export type GenerateDeFiAnimationOptionsOutput = z.infer<typeof GenerateDeFiAnimationOptionsOutputSchema>;

export async function generateDeFiAnimationOptions(input: GenerateDeFiAnimationOptionsInput): Promise<GenerateDeFiAnimationOptionsOutput> {
  return generateDeFiAnimationOptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDeFiAnimationOptionsPrompt',
  input: {schema: GenerateDeFiAnimationOptionsInputSchema},
  output: {schema: GenerateDeFiAnimationOptionsOutputSchema},
  prompt: `You are an expert animation designer specializing in DeFi (Decentralized Finance) content.

You will generate {{numberOfOptions}} motion animation options based on the provided DeFi category content. Each option should include a description and clear instructions on how to create the animation.

DeFi Category Content: {{{defiCategoryContent}}}

{{#if animationStylePreferences}}
Animation Style Preferences: {{{animationStylePreferences}}}
{{/if}}

Ensure that the generated animation options are visually engaging and accurately represent the DeFi concepts.

Output {{numberOfOptions}} animation options in JSON format:
{
  "animationOptions": [
    {
      "description": "",
      "instructions": ""
    }
  ]
}
`,
});

const generateDeFiAnimationOptionsFlow = ai.defineFlow(
  {
    name: 'generateDeFiAnimationOptionsFlow',
    inputSchema: GenerateDeFiAnimationOptionsInputSchema,
    outputSchema: GenerateDeFiAnimationOptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
