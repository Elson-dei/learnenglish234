import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary tracking-tight">
            LearnEnglish
          </span>
          <span className="text-sm font-semibold text-muted-foreground hidden sm:inline-block">
            with Antonela
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="text-xs text-muted-foreground hidden md:inline-block">
            Created by Elson Gjergji
          </span>
          <Link href="/chat">
            <Button variant="outline" className="font-semibold text-primary border-primary hover:bg-primary/10">
              Chat with Antonela
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
