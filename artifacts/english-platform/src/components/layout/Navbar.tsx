import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen } from "lucide-react";

export function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary tracking-tight">
            LearnEnglish
          </span>
          <span className="text-sm font-semibold text-muted-foreground hidden sm:inline-block">
            with Antonela
          </span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-xs text-muted-foreground hidden lg:inline-block">
            Created by Elson Gjergji
          </span>
          <Link href="/grammar">
            <Button variant="ghost" className="hidden sm:flex items-center gap-1.5 font-semibold text-indigo-700 hover:bg-indigo-50">
              <BookOpen size={16} />
              Grammar
            </Button>
          </Link>
          <Link href="/chat">
            <Button className="font-semibold bg-primary text-white hover:bg-primary/90">
              Chat with Antonela
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
