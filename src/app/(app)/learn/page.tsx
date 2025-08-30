import { LearnClient } from "./learn-client";

export default function LearnPage() {
  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">AI Learning Buddy</h1>
        <p className="text-muted-foreground mt-2">Ask me anything! I'm here to help you learn and explore.</p>
      </div>
      <LearnClient />
    </div>
  );
}
