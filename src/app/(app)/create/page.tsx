import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StoryGenerator } from "./story-generator";
import { DrawingGenerator } from "./drawing-generator";
import { BookOpen, Paintbrush } from "lucide-react";

export default function CreatePage() {
  return (
    <div className="max-w-4xl mx-auto w-full">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">Creative Corner</h1>
        <p className="text-muted-foreground mt-2">Let's create something magical with AI!</p>
      </div>
      <Tabs defaultValue="story" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14">
          <TabsTrigger value="story" className="text-lg h-12">
            <BookOpen className="mr-2 h-6 w-6" />
            Story Generator
          </TabsTrigger>
          <TabsTrigger value="drawing" className="text-lg h-12">
            <Paintbrush className="mr-2 h-6 w-6" />
            Drawing Generator
          </TabsTrigger>
        </TabsList>
        <TabsContent value="story" className="mt-6">
          <StoryGenerator />
        </TabsContent>
        <TabsContent value="drawing" className="mt-6">
          <DrawingGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
