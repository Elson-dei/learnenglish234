import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { footballData } from "@/data/football";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle, Timer, Trophy } from "lucide-react";

export default function FootballQuiz() {
  const [, setLocation] = useLocation();
  
  const [userName, setUserName] = useState(() => localStorage.getItem("learnenglish_name") || "");
  const [namePrompted, setNamePrompted] = useState(!!userName);
  const [nameInput, setNameInput] = useState(userName);
  
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes per round
  
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentRound = footballData[currentRoundIndex];
  const currentQ = currentRound?.questions[currentQIndex];
  const totalQuestions = footballData.reduce((acc, round) => acc + round.questions.length, 0);

  useEffect(() => {
    if (!namePrompted || isFinished || isAnswered) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [namePrompted, isFinished, isAnswered, currentRoundIndex]);

  const handleStart = () => {
    if (nameInput.trim()) {
      localStorage.setItem("learnenglish_name", nameInput.trim());
      setUserName(nameInput.trim());
      setNamePrompted(true);
    }
  };

  const handleTimeUp = () => {
    setIsAnswered(true);
    setIsCorrect(false);
    setSelectedAnswer(null);
  };

  const handleCheck = () => {
    if (isAnswered) {
      if (currentQIndex < currentRound.questions.length - 1) {
        setCurrentQIndex(prev => prev + 1);
      } else if (currentRoundIndex < footballData.length - 1) {
        setCurrentRoundIndex(prev => prev + 1);
        setCurrentQIndex(0);
        setTimeLeft(120); // Reset timer for next round
      } else {
        setIsFinished(true);
      }
      setIsAnswered(false);
      setSelectedAnswer(null);
      setIsCorrect(false);
      return;
    }

    if (!selectedAnswer) return;

    const correct = selectedAnswer === currentQ.correctAnswer;
    setIsCorrect(correct);
    setIsAnswered(true);
    if (correct) setScore(prev => prev + 1);
  };

  const percentage = (score / totalQuestions) * 100;
  const passed = percentage >= 70;

  if (!namePrompted) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-8 flex flex-col gap-6">
              <div className="flex justify-center text-secondary mb-4">
                <Trophy size={64} />
              </div>
              <h2 className="text-2xl font-bold text-center">Football Challenge</h2>
              <p className="text-center text-muted-foreground">Test your football knowledge. Enter your name to begin.</p>
              <Input 
                value={nameInput} 
                onChange={(e) => setNameInput(e.target.value)} 
                placeholder="Your name"
                className="text-lg py-6"
              />
              <Button size="lg" className="w-full text-lg bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={handleStart} disabled={!nameInput.trim()}>
                Start Match
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center p-4 gap-8">
          <h1 className="text-4xl font-extrabold text-center">
            {passed ? "Champion!" : "Final Whistle!"}
          </h1>
          <Card className="w-full max-w-md border-4 border-secondary/20">
            <CardContent className="p-8 flex flex-col items-center text-center gap-6">
              <div className="text-6xl font-black text-secondary">
                {Math.round(percentage)}%
              </div>
              <p className="text-lg text-muted-foreground">
                You scored {score} out of {totalQuestions}.
              </p>
              <div className="flex gap-4 w-full">
                <Button className="flex-1" variant="outline" onClick={() => setLocation("/")}>
                  Home
                </Button>
                {passed ? (
                  <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={() => setLocation(`/certificate/football`)}>
                    Get Trophy Certificate
                  </Button>
                ) : (
                  <Button className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground" onClick={() => window.location.reload()}>
                    Play Rematch
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  const totalCurrentQIndex = footballData.slice(0, currentRoundIndex).reduce((acc, r) => acc + r.questions.length, 0) + currentQIndex;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="w-full bg-white border-b border-border py-4 sticky top-16 z-40">
        <div className="container mx-auto px-4 flex flex-col gap-2">
          <div className="flex justify-between items-center text-sm font-bold text-muted-foreground">
            <span>{currentRound.title}</span>
            <div className={`flex items-center gap-1 ${timeLeft < 30 ? 'text-destructive animate-pulse' : 'text-secondary'}`}>
              <Timer size={16} />
              {mins}:{secs.toString().padStart(2, '0')}
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <Progress value={(totalCurrentQIndex / totalQuestions) * 100} className="h-4 rounded-full [&>div]:bg-secondary bg-muted" />
            </div>
            <div className="font-bold text-secondary">
              {totalCurrentQIndex + 1}/{totalQuestions}
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-3xl flex flex-col">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
          {currentQ.text}
        </h2>

        <div className="flex-1 flex flex-col gap-4 justify-center min-h-[300px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQ.options.map((opt, i) => (
              <Button
                key={i}
                variant={selectedAnswer === opt ? "default" : "outline"}
                className={`h-auto py-6 text-lg justify-start px-6 border-2 transition-all ${
                  selectedAnswer === opt ? "bg-secondary text-secondary-foreground border-secondary" : "border-border hover:border-secondary/50"
                } ${
                  isAnswered && opt === currentQ.correctAnswer ? "bg-success hover:bg-success border-success text-success-foreground" : ""
                } ${
                  isAnswered && selectedAnswer === opt && opt !== currentQ.correctAnswer ? "bg-destructive hover:bg-destructive border-destructive text-destructive-foreground" : ""
                }`}
                onClick={() => !isAnswered && setSelectedAnswer(opt)}
                disabled={isAnswered}
              >
                <div className="flex items-center w-full">
                  <span className="font-bold mr-4 opacity-50">{['A', 'B', 'C', 'D'][i]}</span>
                  <span className="flex-1 text-left">{opt}</span>
                </div>
              </Button>
            ))}
          </div>
        </div>

        <div className={`mt-8 p-6 rounded-2xl border-2 flex items-center justify-between transition-all ${
          !isAnswered ? "border-transparent bg-transparent" :
          isCorrect ? "border-success bg-success/10" : "border-destructive bg-destructive/10"
        }`}>
          <div className="flex items-center gap-4">
            {isAnswered && (
              isCorrect ? (
                <>
                  <CheckCircle2 className="text-success w-8 h-8" />
                  <span className="text-xl font-bold text-success">GOAL!</span>
                </>
              ) : (
                <>
                  <XCircle className="text-destructive w-8 h-8" />
                  <span className="text-xl font-bold text-destructive">Missed! The answer was {currentQ.correctAnswer}</span>
                </>
              )
            )}
          </div>
          <Button
            size="lg"
            className={`px-12 text-lg ${
              !isAnswered ? "bg-secondary hover:bg-secondary/90 text-secondary-foreground" :
              isCorrect ? "bg-success hover:bg-success/90" : "bg-destructive hover:bg-destructive/90"
            }`}
            onClick={handleCheck}
            disabled={!isAnswered && !selectedAnswer}
          >
            {isAnswered ? "Continue" : "Shoot"}
          </Button>
        </div>
      </main>
    </div>
  );
}
