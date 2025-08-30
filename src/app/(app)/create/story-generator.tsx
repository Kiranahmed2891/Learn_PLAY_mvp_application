'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generateStoryFromPrompt } from '@/ai/flows/generate-story-from-prompt';
import { Loader2, Wand2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export function StoryGenerator() {
  const [prompt, setPrompt] = useState('');
  const [story, setStory] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setStory('');
    startTransition(async () => {
      const result = await generateStoryFromPrompt(prompt);
      if (result) {
        setStory(result);
      } else {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'Could not generate a story. Please try again.',
        });
      }
    });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Tell Me a Story About...</CardTitle>
        <CardDescription>Describe what you want the story to be about, and I'll write it for you!</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="For example: 'a friendly dragon who loves to bake cakes'"
            className="min-h-[100px] text-base"
            disabled={isPending}
          />
          <Button type="submit" className="w-full" disabled={isPending || !prompt.trim()}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Generate Story
          </Button>
        </form>
      </CardContent>
      {(isPending || story) && (
        <CardFooter className="flex flex-col items-start w-full">
            <h3 className="text-lg font-semibold mb-2">Your Magical Story</h3>
            <Card className="w-full bg-blue-50/50">
              <ScrollArea className="h-72 w-full p-4">
              {isPending ? (
                <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
                ) : (
                <p className="whitespace-pre-wrap text-foreground/90">{story}</p>
              )}
              </ScrollArea>
            </Card>
        </CardFooter>
      )}
    </Card>
  );
}
