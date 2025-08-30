import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function WelcomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-blue-100 p-8 text-center">
      <div className="flex items-center justify-center space-x-4 mb-6">
        <Sparkles className="h-16 w-16 text-accent animate-pulse" />
        <h1 className="text-6xl font-bold font-headline text-primary tracking-tight">
          Tale Weaver
        </h1>
        <Sparkles className="h-16 w-16 text-accent animate-pulse" />
      </div>
      <p className="max-w-md text-lg text-foreground/80 mb-8">
        Your magical AI friend for stories, drawings, and learning adventures!
      </p>
      <Button asChild size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300">
        <Link href="/dashboard">Let's Go!</Link>
      </Button>
    </main>
  );
}
