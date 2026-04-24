import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Trophy, GraduationCap, MessageCircle } from "lucide-react";

export default function Home() {
  const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 tracking-tight">
            Master English with <span className="text-primary">Teacher Antonela</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            The fun, effective way to learn English. Choose your level or try one of our special challenges!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link href="/chat">
            <Card className="hover-elevate cursor-pointer border-2 border-primary/20 hover:border-primary transition-colors h-full">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <MessageCircle size={32} />
                </div>
                <h3 className="text-xl font-bold">Chat with Antonela</h3>
                <p className="text-sm text-muted-foreground">Practice real conversations with your AI English teacher.</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/football">
            <Card className="hover-elevate cursor-pointer border-2 border-secondary/20 hover:border-secondary transition-colors h-full">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  <Trophy size={32} />
                </div>
                <h3 className="text-xl font-bold">Football Quiz</h3>
                <p className="text-sm text-muted-foreground">Test your knowledge of the beautiful game in English.</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/toefl">
            <Card className="hover-elevate cursor-pointer border-2 border-accent/20 hover:border-accent transition-colors h-full">
              <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <GraduationCap size={32} />
                </div>
                <h3 className="text-xl font-bold">TOEFL Simulation</h3>
                <p className="text-sm text-muted-foreground">Prepare for your exam with full Reading, Listening, Speaking & Writing tests.</p>
              </CardContent>
            </Card>
          </Link>

          <Card className="border-2 border-muted h-full opacity-80">
            <CardContent className="p-6 flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <BookOpen size={32} />
              </div>
              <h3 className="text-xl font-bold">More Coming Soon</h3>
              <p className="text-sm text-muted-foreground">New challenges and lessons are added regularly.</p>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">Choose Your Level</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {levels.map((level) => (
              <Link key={level} href={`/quiz/${level}`}>
                <Card className="hover-elevate cursor-pointer border-2 border-transparent hover:border-primary transition-colors text-center py-6 bg-card">
                  <span className="text-3xl font-black text-primary">{level}</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
