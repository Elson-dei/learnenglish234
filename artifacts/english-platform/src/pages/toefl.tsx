import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { toeflData } from "@/data/toefl";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Headphones, BookOpen, PenTool, Mic, Play, Square, Loader2, CheckCircle2, Trophy, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Section = "listening" | "reading" | "writing" | "speaking" | "results";

const SECTIONS: Section[] = ["listening", "reading", "writing", "speaking"];
const SECTION_LABELS: Record<Section, string> = {
  listening: "Listening",
  reading: "Reading",
  writing: "Writing",
  speaking: "Speaking",
  results: "Results",
};

export default function ToeflSimulation() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [userName, setUserName] = useState(() => localStorage.getItem("learnenglish_name") || "");
  const [namePrompted, setNamePrompted] = useState(!!userName);

  const [currentSection, setCurrentSection] = useState<Section>("listening");
  const [completedSections, setCompletedSections] = useState<Set<Section>>(new Set());

  // Listening state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [listenAnswers, setListenAnswers] = useState<Record<string, string>>({});

  // Reading state
  const [readAnswers, setReadAnswers] = useState<Record<string, string>>({});

  // Writing state
  const [essayText, setEssayText] = useState("");
  const [writingTimer, setWritingTimer] = useState(1800);
  const [writingStarted, setWritingStarted] = useState(false);

  // Speaking state
  const [isRecording, setIsRecording] = useState(false);
  const [recordTimer, setRecordTimer] = useState(0);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);

  // Scores
  const [scores, setScores] = useState<Record<Section, number>>({
    listening: 0, reading: 0, writing: 0, speaking: 0, results: 0
  });

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => setRecordTimer(p => p + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (writingStarted && writingTimer > 0) {
      interval = setInterval(() => setWritingTimer(p => p - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [writingStarted, writingTimer]);

  const playPassageAudio = (text: string) => {
    if (isPlayingAudio || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.pitch = 0.95;
    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);
    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorder.current = recorder;
      audioChunks.current = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) audioChunks.current.push(e.data); };
      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(audioBlob));
      };
      recorder.start();
      setIsRecording(true);
      setRecordTimer(0);
    } catch {
      toast({ title: "Microphone access denied", variant: "destructive" });
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach(t => t.stop());
      setIsRecording(false);
    }
  };

  const calcListeningScore = () => {
    const lData = toeflData.listening[0];
    let correct = 0;
    lData.questions.forEach(q => { if (listenAnswers[q.id] === q.correctAnswer) correct++; });
    return Math.round((correct / lData.questions.length) * 30);
  };

  const calcReadingScore = () => {
    const rData = toeflData.reading[0];
    let correct = 0;
    rData.questions.forEach(q => { if (readAnswers[q.id] === q.correctAnswer) correct++; });
    return Math.round((correct / rData.questions.length) * 30);
  };

  const calcWritingScore = () => {
    const words = essayText.trim().split(/\s+/).filter(Boolean).length;
    if (words >= 150) return 30;
    if (words >= 100) return 22;
    if (words >= 50) return 14;
    if (words >= 20) return 8;
    return 0;
  };

  const calcSpeakingScore = () => recordedUrl ? 10 : 0;

  const completeSection = () => {
    window.speechSynthesis.cancel();
    const idx = SECTIONS.indexOf(currentSection);
    const newCompleted = new Set(completedSections);
    newCompleted.add(currentSection);
    setCompletedSections(newCompleted);

    let sectionScore = 0;
    if (currentSection === "listening") sectionScore = calcListeningScore();
    if (currentSection === "reading") sectionScore = calcReadingScore();
    if (currentSection === "writing") sectionScore = calcWritingScore();
    if (currentSection === "speaking") sectionScore = calcSpeakingScore();

    const newScores = { ...scores, [currentSection]: sectionScore };
    setScores(newScores);

    if (idx < SECTIONS.length - 1) {
      setCurrentSection(SECTIONS[idx + 1]);
    } else {
      setCurrentSection("results");
    }
  };

  const handleStart = (name: string) => {
    if (name.trim()) {
      localStorage.setItem("learnenglish_name", name.trim());
      setUserName(name.trim());
      setNamePrompted(true);
    }
  };

  if (!namePrompted) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardContent className="p-8 flex flex-col gap-6 text-center">
              <BookOpen size={64} className="mx-auto text-accent" />
              <h2 className="text-2xl font-bold">TOEFL Simulator</h2>
              <p className="text-muted-foreground">Practice all four sections in order. Enter your name to begin.</p>
              <Input
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Your name"
                className="text-lg py-6"
                onKeyDown={(e) => e.key === "Enter" && handleStart(userName)}
              />
              <Button size="lg" className="w-full text-lg bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => handleStart(userName)} disabled={!userName.trim()}>
                Start Exam
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const lData = toeflData.listening[0];
  const rData = toeflData.reading[0];
  const wData = toeflData.writing[0];
  const sData = toeflData.speaking[0];

  const sectionIndex = currentSection === "results" ? 4 : SECTIONS.indexOf(currentSection);
  const progressPercent = (sectionIndex / 4) * 100;

  const totalScore = scores.listening + scores.reading + scores.writing + scores.speaking;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="w-full bg-white border-b shadow-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-3 max-w-5xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              {SECTIONS.map((s, i) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    currentSection === s
                      ? "bg-primary text-white"
                      : completedSections.has(s)
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-400"
                  }`}>
                    {completedSections.has(s) ? <CheckCircle2 size={14} /> : null}
                    {SECTION_LABELS[s]}
                  </div>
                  {i < SECTIONS.length - 1 && <ArrowRight size={14} className="text-gray-300" />}
                </div>
              ))}
            </div>
            <span className="text-sm text-muted-foreground font-medium">
              {currentSection !== "results" ? `Section ${sectionIndex + 1} of 4` : "Complete!"}
            </span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>
      </div>

      <main className="flex-1 container mx-auto p-4 max-w-5xl">

        {currentSection === "results" && (
          <div className="flex flex-col items-center gap-8 py-12">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Trophy size={48} className="text-primary" />
            </div>
            <div className="text-center">
              <h1 className="text-4xl font-extrabold mb-2">Your Results</h1>
              <p className="text-muted-foreground text-lg">Well done, {userName}! Here are your scores.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl">
              {[
                { label: "Listening", icon: <Headphones size={24} />, score: scores.listening, max: 30, color: "text-primary" },
                { label: "Reading", icon: <BookOpen size={24} />, score: scores.reading, max: 30, color: "text-blue-600" },
                { label: "Writing", icon: <PenTool size={24} />, score: scores.writing, max: 30, color: "text-orange-500" },
                { label: "Speaking", icon: <Mic size={24} />, score: scores.speaking, max: 10, color: "text-red-500" },
              ].map(({ label, icon, score, max, color }) => (
                <Card key={label} className="text-center shadow-md border-2">
                  <CardContent className="p-6 flex flex-col items-center gap-3">
                    <div className={color}>{icon}</div>
                    <p className="font-semibold text-gray-600">{label}</p>
                    <p className={`text-4xl font-extrabold ${color}`}>{score}</p>
                    <p className="text-sm text-muted-foreground">out of {max}</p>
                    <Progress value={(score / max) * 100} className="h-2 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className={`w-full max-w-sm text-center shadow-lg border-4 ${totalScore >= 70 ? "border-green-400" : "border-orange-400"}`}>
              <CardContent className="p-8">
                <p className="text-muted-foreground mb-1">Total Score</p>
                <p className={`text-7xl font-extrabold mb-2 ${totalScore >= 70 ? "text-green-600" : "text-orange-500"}`}>{totalScore}</p>
                <p className="text-xl font-bold text-muted-foreground mb-4">out of 100</p>
                <div className={`py-2 px-4 rounded-full font-bold text-lg ${totalScore >= 70 ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>
                  {totalScore >= 70 ? "PASSED ✓" : "Keep Practising"}
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-4">
              {totalScore >= 70 && (
                <Button size="lg" className="bg-primary text-white" onClick={() => setLocation("/certificate/toefl")}>
                  Get Certificate
                </Button>
              )}
              <Button size="lg" variant="outline" onClick={() => setLocation("/")}>Back to Home</Button>
            </div>
          </div>
        )}

        {currentSection === "listening" && (
          <div className="mt-6">
            <Card className="border-t-4 border-t-primary shadow-md">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3"><Headphones className="text-primary" /> Listening Section</h2>
                <div className="mb-8 p-6 bg-primary/5 rounded-xl border border-primary/20 text-center">
                  <h3 className="font-bold text-xl mb-4">{lData.title}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">Listen to the audio first, then answer the questions below.</p>
                  <Button size="lg" onClick={() => playPassageAudio(lData.passage)} disabled={isPlayingAudio} className="gap-2">
                    {isPlayingAudio ? <Loader2 className="animate-spin" /> : <Play />}
                    {isPlayingAudio ? "Playing Audio..." : "Play Audio"}
                  </Button>
                </div>
                <div className="space-y-8">
                  {lData.questions.map((q, i) => (
                    <div key={q.id} className="bg-white p-6 rounded-xl border shadow-sm">
                      <p className="font-bold text-lg mb-4">{i + 1}. {q.text}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options.map((opt) => (
                          <label key={opt} className={`flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            listenAnswers[q.id] === opt ? "border-primary bg-primary/5" : "border-gray-200 hover:border-primary/30 hover:bg-gray-50"
                          }`}>
                            <input
                              type="radio"
                              name={`l-${q.id}`}
                              className="w-5 h-5 text-primary"
                              checked={listenAnswers[q.id] === opt}
                              onChange={() => setListenAnswers(prev => ({ ...prev, [q.id]: opt }))}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex justify-end">
                  <Button size="lg" onClick={completeSection} className="gap-2 px-8">
                    Next: Reading <ArrowRight size={18} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {currentSection === "reading" && (
          <div className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" style={{ minHeight: "700px" }}>
              <Card className="border-t-4 border-t-blue-500 shadow-md flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col min-h-0">
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-3"><BookOpen className="text-blue-600" /> {rData.title}</h2>
                  <ScrollArea className="flex-1 rounded-xl bg-gray-50 p-6 border text-base leading-relaxed">
                    {rData.passage}
                  </ScrollArea>
                </CardContent>
              </Card>
              <Card className="shadow-md flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col min-h-0">
                  <h3 className="font-bold text-xl mb-4">Questions</h3>
                  <ScrollArea className="flex-1">
                    <div className="space-y-6 pr-2">
                      {rData.questions.map((q, i) => (
                        <div key={q.id} className="bg-white p-5 rounded-xl border">
                          <p className="font-bold mb-3">{i + 1}. {q.text}</p>
                          <div className="space-y-2">
                            {q.options.map((opt) => (
                              <label key={opt} className={`flex items-center gap-3 p-3 border-2 rounded-lg cursor-pointer transition-all text-sm ${
                                readAnswers[q.id] === opt ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                              }`}>
                                <input
                                  type="radio"
                                  name={`r-${q.id}`}
                                  className="w-4 h-4 text-blue-500"
                                  checked={readAnswers[q.id] === opt}
                                  onChange={() => setReadAnswers(prev => ({ ...prev, [q.id]: opt }))}
                                />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div className="flex justify-end pt-4">
                        <Button size="lg" onClick={completeSection} className="gap-2 px-8">
                          Next: Writing <ArrowRight size={18} />
                        </Button>
                      </div>
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {currentSection === "writing" && (
          <div className="mt-6">
            <Card className="border-t-4 border-t-orange-500 shadow-md">
              <CardContent className="p-6 md:p-8 flex flex-col gap-6">
                <h2 className="text-2xl font-bold flex items-center gap-3"><PenTool className="text-orange-500" /> Writing Section</h2>
                <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
                  <h3 className="font-bold text-xl mb-2">{wData.title}</h3>
                  <p className="text-lg">{wData.prompt}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    Words: <span className="font-bold text-foreground">{essayText.trim().split(/\s+/).filter(Boolean).length}</span>
                    <span className="ml-2 text-gray-400">(aim for 150+)</span>
                  </div>
                  {writingStarted && (
                    <div className={`font-mono font-bold text-lg ${writingTimer < 300 ? "text-destructive" : "text-muted-foreground"}`}>
                      ⏱ {Math.floor(writingTimer / 60)}:{(writingTimer % 60).toString().padStart(2, "0")}
                    </div>
                  )}
                </div>
                <Textarea
                  placeholder="Type your essay here..."
                  className="min-h-[350px] text-lg p-6 font-serif resize-none focus-visible:ring-orange-400"
                  value={essayText}
                  onChange={(e) => {
                    setEssayText(e.target.value);
                    if (!writingStarted && e.target.value.length > 0) setWritingStarted(true);
                  }}
                />
                <div className="flex justify-end">
                  <Button size="lg" onClick={completeSection} className="gap-2 px-8 bg-orange-500 hover:bg-orange-600">
                    Next: Speaking <ArrowRight size={18} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {currentSection === "speaking" && (
          <div className="mt-6">
            <Card className="border-t-4 border-t-red-500 shadow-md">
              <CardContent className="p-6 md:p-12 flex flex-col items-center text-center gap-8">
                <h2 className="text-2xl font-bold flex items-center gap-3"><Mic className="text-red-500" /> Speaking Section</h2>
                <div className="bg-red-50 p-6 rounded-xl border border-red-200 max-w-2xl w-full">
                  <h3 className="font-bold text-xl mb-2">{sData.title}</h3>
                  <p className="text-lg">{sData.prompt}</p>
                </div>
                <p className="text-muted-foreground text-sm">Prepare for 15 seconds, then record your response (up to 45 seconds).</p>

                <div className="w-48 h-48 rounded-full border-8 border-gray-100 flex items-center justify-center relative bg-white shadow-inner">
                  {isRecording && <div className="absolute inset-0 rounded-full border-8 border-red-500 animate-pulse" />}
                  <div className="text-4xl font-mono font-bold">
                    {Math.floor(recordTimer / 60)}:{(recordTimer % 60).toString().padStart(2, "0")}
                  </div>
                </div>

                <div className="flex gap-4">
                  {!isRecording ? (
                    <Button onClick={startRecording} size="lg" className="gap-2 bg-red-500 hover:bg-red-600 text-white rounded-full px-8 py-6 text-lg">
                      <Mic /> Start Recording
                    </Button>
                  ) : (
                    <Button onClick={stopRecording} size="lg" variant="outline" className="gap-2 border-red-500 text-red-500 hover:bg-red-50 rounded-full px-8 py-6 text-lg">
                      <Square /> Stop Recording
                    </Button>
                  )}
                </div>

                {recordedUrl && !isRecording && (
                  <div className="p-6 bg-gray-50 rounded-xl w-full max-w-md border">
                    <p className="font-bold mb-4">Your Response</p>
                    <audio src={recordedUrl} controls className="w-full" />
                  </div>
                )}

                <Button size="lg" onClick={completeSection} className="gap-2 px-10 mt-4">
                  Finish & See Results <Trophy size={18} />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

      </main>
    </div>
  );
}
