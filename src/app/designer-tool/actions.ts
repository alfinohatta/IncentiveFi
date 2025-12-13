
'use server';

import { generateDeFiAnimationOptions, type GenerateDeFiAnimationOptionsOutput } from "@/ai/flows/generate-defi-animation-options";
import { z } from "zod";

const FormSchema = z.object({
  defiCategoryContent: z.string().min(10, { message: "Content must be at least 10 characters." }),
  animationStylePreferences: z.string().optional(),
  numberOfOptions: z.coerce.number().min(1, {message: "Must request at least 1 option."}).max(5, {message: "Cannot request more than 5 options."}),
});

export interface FormState {
  message: 'initial' | 'success' | 'error';
  issues?: string[];
  data?: GenerateDeFiAnimationOptionsOutput;
}

export async function getAnimationOptions(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: "error",
      issues: validatedFields.error.flatten().fieldErrors.defiCategoryContent,
    };
  }
  
  try {
    const result = await generateDeFiAnimationOptions(validatedFields.data);
    return {
      message: 'success',
      data: result,
    }
  } catch (error) {
    console.error(error);
    return {
      message: 'error',
      issues: ['AI generation failed. Please try again later.'],
    }
  }
}
