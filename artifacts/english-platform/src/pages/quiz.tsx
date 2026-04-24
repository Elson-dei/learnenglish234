import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { levelsData, Question } from "@/data/levels";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Volume2, Heart, CheckCircle2, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Quiz() {
  const { level } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [userName, setUserName] = useState(() => localStorage.getItem("learnenglish_name") || "");
  const [namePrompted, setNamePrompted] = useState(!!userName);
  const [nameInput, setNameInput] = useState(userName);
  
  const levelKey = level ? level.toUpperCase() : "";
  const questions = levelsData[levelKey] || [];
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [lives, setLives] = useState(5);
  const [score, setScore] = useState(0);
  const [mode, setMode] = useState<"mcq" | "text">("mcq");
  
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [textInput, setTextInput] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  
  const [isPlaying, setIsPlaying] = useState(false);

  if (!level || !levelsData[levelKey]) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold mb-4">Level not found</h1>
        <Button onClick={() => setLocation("/")}>Go Home</Button>
      </div>
    );
  }

  const handleStart = () => {
    if (nameInput.trim()) {
      localStorage.setItem("learnenglish_name", nameInput.trim());
      setUserName(nameInput.trim());
      setNamePrompted(true);
    }
  };

  const currentQ = questions[currentQIndex];

  const playAudio = (text: string) => {
    if (isPlaying || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCheck = () => {
    if (isAnswered) {
      // Move to next
      if (currentQIndex < questions.length - 1 && lives > 0) {
        setCurrentQIndex((prev) => prev + 1);
        setIsAnswered(false);
        setSelectedAnswer(null);
        setTextInput("");
        setIsCorrect(false);
      } else {
        setIsFinished(true);
      }
      return;
    }

    const answer = mode === "mcq" ? selectedAnswer : textInput.trim();
    if (!answer) return;

    const correct = mode === "mcq" 
      ? answer === currentQ.correctAnswer
      : answer.toLowerCase() === currentQ.correctAnswer.toLowerCase();

    setIsCorrect(correct);
    setIsAnswered(true);

    if (correct) {
      setScore((prev) => prev + 1);
    } else {
      setLives((prev) => prev - 1);
      if (lives - 1 <= 0) {
        setTimeout(() => setIsFinished(true), 1500);
      }
    }
  };

  const percentage = (score / questions.length) * 100;
  const passed = percentage >= 70;

  if (!namePrompted) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-8 flex flex-col gap-6">
              <h2 className="text-2xl font-bold text-center">Welcome to Level {level}</h2>
              <p className="text-center text-muted-foreground">Please enter your name for the certificate.</p>
              <Input 
                value={nameInput} 
                onChange={(e) => setNameInput(e.target.value)} 
                placeholder="Your name"
                className="text-lg py-6"
                data-testid="input-name"
              />
              <Button size="lg" className="w-full text-lg" onClick={handleStart} disabled={!nameInput.trim()} data-testid="button-start-quiz">
                Start Quiz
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
            {passed ? "Congratulations!" : "Keep Trying!"}
          </h1>
          <Card className="w-full max-w-md border-4 border-primary/20">
            <CardContent className="p-8 flex flex-col items-center text-center gap-6">
              <div className="text-6xl font-black text-primary">
                {Math.round(percentage)}%
              </div>
              <p className="text-lg text-muted-foreground">
                You scored {score} out of {questions.length}.
              </p>
              <div className="flex gap-4 w-full">
                <Button className="flex-1" variant="outline" onClick={() => setLocation("/")} data-testid="button-home">
                  Home
                </Button>
                {passed ? (
                  <Button className="flex-1" onClick={() => setLocation(`/certificate/level-${level}`)} data-testid="button-certificate">
                    Get Certificate
                  </Button>
                ) : (
                  <Button className="flex-1" onClick={() => window.location.reload()} data-testid="button-retry">
                    Try Again
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="w-full bg-white border-b border-border py-4 sticky top-16 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-destructive font-bold text-lg">
            <Heart className="fill-destructive text-destructive" />
            <span data-testid="text-lives">{lives}</span>
          </div>
          <div className="flex-1 max-w-2xl">
            <Progress value={(currentQIndex / questions.length) * 100} className="h-4 rounded-full bg-muted" />
          </div>
          <div className="font-bold text-primary">
            {currentQIndex + 1}/{questions.length}
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-3xl flex flex-col">
        <div className="flex justify-end mb-4">
          <Button variant="ghost" size="sm" onClick={() => setMode(mode === "mcq" ? "text" : "mcq")}>
            Switch to {mode === "mcq" ? "Text Input" : "Multiple Choice"}
          </Button>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center flex items-center justify-center gap-4">
          {currentQ.text}
          <Button 
            variant="outline" 
            size="icon" 
            className="rounded-full w-10 h-10 flex-shrink-0"
            onClick={() => playAudio(currentQ.text)}
            disabled={isPlaying}
            data-testid="button-play-audio"
          >
            <Volume2 className={isPlaying ? "text-primary animate-pulse" : ""} />
          </Button>
        </h2>

        <div className="flex-1 flex flex-col gap-4 justify-center min-h-[300px]">
          {mode === "mcq" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQ.options.map((opt, i) => (
                <Button
                  key={i}
                  variant={selectedAnswer === opt ? "default" : "outline"}
                  className={`h-auto py-6 text-lg justify-start px-6 border-2 transition-all ${
                    selectedAnswer === opt ? "border-primary" : "border-border hover:border-primary/50"
                  } ${
                    isAnswered && opt === currentQ.correctAnswer ? "bg-success hover:bg-success border-success text-success-foreground" : ""
                  } ${
                    isAnswered && selectedAnswer === opt && opt !== currentQ.correctAnswer ? "bg-destructive hover:bg-destructive border-destructive text-destructive-foreground" : ""
                  }`}
                  onClick={() => !isAnswered && setSelectedAnswer(opt)}
                  disabled={isAnswered}
                  data-testid={`button-option-${i}`}
                >
                  <div className="flex items-center w-full">
                    <span className="font-bold text-muted-foreground mr-4 opacity-50">{i + 1}</span>
                    <span className="flex-1 text-left">{opt}</span>
                  </div>
                </Button>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Input
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Type your answer here..."
                className={`text-xl py-8 px-6 max-w-lg text-center ${
                  isAnswered && isCorrect ? "border-success text-success focus-visible:ring-success" : ""
                } ${
                  isAnswered && !isCorrect ? "border-destructive text-destructive focus-visible:ring-destructive" : ""
                }`}
                disabled={isAnswered}
                autoFocus
                data-testid="input-text-answer"
                onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
              />
              {isAnswered && !isCorrect && (
                <div className="text-success font-bold text-lg">
                  Correct answer: {currentQ.correctAnswer}
                </div>
              )}
            </div>
          )}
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
                  <span className="text-xl font-bold text-success">Great job!</span>
                </>
              ) : (
                <>
                  <XCircle className="text-destructive w-8 h-8" />
                  <span className="text-xl font-bold text-destructive">Not quite right.</span>
                </>
              )
            )}
          </div>
          <Button
            size="lg"
            className={`px-12 text-lg ${
              isAnswered && isCorrect ? "bg-success hover:bg-success/90" : 
              isAnswered && !isCorrect ? "bg-destructive hover:bg-destructive/90" : ""
            }`}
            onClick={handleCheck}
            disabled={!isAnswered && mode === "mcq" && !selectedAnswer}
            data-testid="button-check"
          >
            {isAnswered ? "Continue" : "Check"}
          </Button>
        </div>
      </main>
    </div>
  );
}
