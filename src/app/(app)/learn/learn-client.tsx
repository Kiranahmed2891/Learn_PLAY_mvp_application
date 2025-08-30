'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { Bot, User, CornerDownLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { answerQuestionWithAI } from '@/ai/flows/answer-question-with-ai';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function LearnClient() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);

    startTransition(async () => {
      const response = await answerQuestionWithAI({ question: input });
      if (response && response.answer) {
        const assistantMessage: Message = { role: 'assistant', content: response.answer };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'Could not get an answer from the AI buddy.',
        });
        setMessages((prev) => prev.slice(0, -1)); // Remove user message on error
      }
    });

    setInput('');
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);


  return (
    <Card className="flex-1 flex flex-col shadow-lg">
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-6">
          {messages.map((message, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-4',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'assistant' && (
                <div className="p-2 bg-primary text-primary-foreground rounded-full">
                  <Bot className="h-6 w-6" />
                </div>
              )}
              <div
                className={cn(
                  'max-w-md rounded-xl px-4 py-3 text-base',
                  message.role === 'user'
                    ? 'bg-blue-100 text-foreground'
                    : 'bg-gray-100 text-foreground'
                )}
              >
                <p>{message.content}</p>
              </div>
              {message.role === 'user' && (
                <div className="p-2 bg-accent text-accent-foreground rounded-full">
                  <User className="h-6 w-6" />
                </div>
              )}
            </div>
          ))}
          {isPending && (
             <div className="flex items-start gap-4 justify-start">
                <div className="p-2 bg-primary text-primary-foreground rounded-full">
                  <Bot className="h-6 w-6" />
                </div>
                <div className="max-w-md rounded-xl px-4 py-3 text-base bg-gray-100 text-foreground">
                    <div className="flex items-center space-x-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Thinking...</span>
                    </div>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <CardContent className="p-4 border-t">
        <form onSubmit={handleSubmit} className="relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question here..."
            className="pr-20 h-12 rounded-full text-lg"
            disabled={isPending}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute top-1.5 right-1.5 rounded-full h-9 w-14"
            disabled={isPending || !input.trim()}
          >
            {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <CornerDownLeft className="h-5 w-5" />}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
