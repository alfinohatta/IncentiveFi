'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getAnimationOptions, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="animate-spin" /> : <Wand2 />}
      {pending ? 'Generating...' : 'Generate Options'}
    </Button>
  );
}

export default function DesignerToolClient() {
  const { toast } = useToast();
  const initialState: FormState = { message: 'initial' };
  const [state, formAction] = useFormState(getAnimationOptions, initialState);

  useEffect(() => {
    if (state.message === 'error' && state.issues) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.issues.join(', '),
      });
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Animation Idea Generator</CardTitle>
          <CardDescription>
            Use generative AI to brainstorm motion animation options based on DeFi category content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="defiCategoryContent">DeFi Category Content</Label>
              <Textarea
                id="defiCategoryContent"
                name="defiCategoryContent"
                placeholder="e.g., 'Yield farming involves staking or lending crypto assets to generate high returns or rewards in the form of additional cryptocurrency...'"
                required
                rows={5}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="animationStylePreferences">Animation Style (Optional)</Label>
                <Input
                  id="animationStylePreferences"
                  name="animationStylePreferences"
                  placeholder="e.g., 'Futuristic, minimalist, holographic'"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="numberOfOptions">Number of Options</Label>
                <Input
                  id="numberOfOptions"
                  name="numberOfOptions"
                  type="number"
                  defaultValue="3"
                  min="1"
                  max="5"
                  required
                />
              </div>
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.message === 'success' && state.data && (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Generated Animation Options</h2>
            {state.data.animationOptions.map((option, index) => (
                <Card key={index}>
                    <CardHeader>
                        <CardTitle>Option {index + 1}</CardTitle>
                        <CardDescription>{option.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <h4 className="mb-2 font-semibold">Instructions:</h4>
                        <p className="whitespace-pre-wrap text-sm text-muted-foreground">{option.instructions}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
      )}
    </div>
  );
}
