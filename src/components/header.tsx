import { SidebarTrigger } from '@/components/ui/sidebar';
import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-4">
        <Badge variant="secondary" className="text-base py-1 px-3 border-accent/50 border-2">
            Level 1
        </Badge>
        <div className="flex items-center gap-2 font-semibold text-lg text-accent">
          <Star className="h-6 w-6 fill-current" />
          <span>5</span>
        </div>
      </div>
    </header>
  );
}
