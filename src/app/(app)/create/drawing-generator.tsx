'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateDrawing } from '@/ai/flows/generate-drawing-from-prompt';
import { Loader2, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export function DrawingGenerator() {
  const [prompt, setPrompt] = useState('');
  const [drawing, setDrawing] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setDrawing('');
    startTransition(async () => {
      const result = await generateDrawing({ prompt });
      if (result && result.drawingDataUri) {
        setDrawing(result.drawingDataUri);
      } else {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'Could not generate a drawing. Please try again.',
        });
      }
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Draw Me a Picture of...</CardTitle>
        <CardDescription>Describe what you want me to draw, and I'll create a picture for you!</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="For example: 'a happy robot playing with a red ball'"
            className="min-h-[100px] text-base"
            disabled={isPending}
          />
          <Button type="submit" className="w-full" disabled={isPending || !prompt.trim()}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate Drawing
          </Button>
        </form>
      </CardContent>
      {(isPending || drawing) && (
        <CardFooter className="flex flex-col items-center w-full">
            <h3 className="text-lg font-semibold mb-2">Your Magical Drawing</h3>
            <div className="aspect-square w-full max-w-md rounded-lg overflow-hidden border bg-gray-100 flex items-center justify-center">
              {isPending ? (
                <Skeleton className="h-full w-full" />
                ) : (
                <Image
                  src={drawing}
                  alt={prompt}
                  width={512}
                  height={512}
                  className="object-contain"
                  data-ai-hint="child drawing"
                />
              )}
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
