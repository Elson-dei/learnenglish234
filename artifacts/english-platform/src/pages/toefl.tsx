import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { toeflData } from "@/data/toefl";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Headphones, BookOpen, PenTool, Mic, Play, Square, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ToeflSimulation() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [userName, setUserName] = useState(() => localStorage.getItem("learnenglish_name") || "");
  const [namePrompted, setNamePrompted] = useState(!!userName);
  
  const [activeTab, setActiveTab] = useState("listening");
  
  // Listening State
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  
  // Speaking State
  const [isRecording, setIsRecording] = useState(false);
  const [recordTimer, setRecordTimer] = useState(0);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => setRecordTimer(p => p + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleStart = (name: string) => {
    if (name.trim()) {
      localStorage.setItem("learnenglish_name", name.trim());
      setUserName(name.trim());
      setNamePrompted(true);
    }
  };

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
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunks.current.push(e.data);
      };
      
      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setRecordedUrl(url);
      };
      
      recorder.start();
      setIsRecording(true);
      setRecordTimer(0);
    } catch (err) {
      toast({ title: "Microphone access denied", variant: "destructive" });
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current && isRecording) {
      mediaRecorder.current.stop();
      mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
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
              <p className="text-muted-foreground">Practice all four sections of the test. Enter your name to begin.</p>
              <Input 
                value={userName} 
                onChange={(e) => setUserName(e.target.value)} 
                placeholder="Your name"
                className="text-lg py-6"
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

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-1 container mx-auto p-4 max-w-6xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">TOEFL Practice Test</h1>
          <Button variant="outline" onClick={() => setLocation("/certificate/toefl")} className="border-accent text-accent hover:bg-accent/10">
            Finish & Get Certificate
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full justify-start h-16 bg-white border shadow-sm rounded-xl mb-6 px-2">
            <TabsTrigger value="listening" className="flex gap-2 text-lg px-6 data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-lg">
              <Headphones size={20} /> Listening
            </TabsTrigger>
            <TabsTrigger value="reading" className="flex gap-2 text-lg px-6 data-[state=active]:bg-secondary/10 data-[state=active]:text-secondary rounded-lg">
              <BookOpen size={20} /> Reading
            </TabsTrigger>
            <TabsTrigger value="writing" className="flex gap-2 text-lg px-6 data-[state=active]:bg-accent/10 data-[state=active]:text-accent rounded-lg">
              <PenTool size={20} /> Writing
            </TabsTrigger>
            <TabsTrigger value="speaking" className="flex gap-2 text-lg px-6 data-[state=active]:bg-destructive/10 data-[state=active]:text-destructive rounded-lg">
              <Mic size={20} /> Speaking
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listening" className="mt-0">
            <Card className="border-t-4 border-t-primary shadow-md">
              <CardContent className="p-6 md:p-8">
                <div className="mb-8 p-6 bg-primary/5 rounded-xl border border-primary/20 text-center">
                  <h3 className="font-bold text-xl mb-4">{lData.title}</h3>
                  <Button 
                    size="lg" 
                    onClick={() => playPassageAudio(lData.passage)}
                    disabled={isPlayingAudio}
                    className="gap-2"
                  >
                    {isPlayingAudio ? <Loader2 className="animate-spin" /> : <Play />}
                    {isPlayingAudio ? "Playing Audio..." : "Play Lecture Audio"}
                  </Button>
                </div>
                <div className="space-y-8">
                  {lData.questions.map((q, i) => (
                    <div key={q.id} className="bg-white p-6 rounded-xl border shadow-sm">
                      <p className="font-bold text-lg mb-4">{i + 1}. {q.text}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options.map((opt) => (
                          <label key={opt} className="flex items-center gap-3 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                            <input type="radio" name={`l-${q.id}`} className="w-5 h-5 text-primary" />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reading" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[800px]">
              <Card className="border-t-4 border-t-secondary shadow-md h-full flex flex-col">
                <CardContent className="p-6 flex-1 flex flex-col min-h-0">
                  <h3 className="font-bold text-2xl mb-4">{rData.title}</h3>
                  <ScrollArea className="flex-1 rounded-xl bg-gray-50 p-6 border text-lg leading-relaxed">
                    {rData.passage}
                  </ScrollArea>
                </CardContent>
              </Card>
              <Card className="shadow-md h-full flex flex-col">
                <CardContent className="p-6 flex-1 min-h-0">
                  <ScrollArea className="h-full pr-4">
                    <div className="space-y-6">
                      {rData.questions.map((q, i) => (
                        <div key={q.id} className="bg-white p-5 rounded-xl border">
                          <p className="font-bold mb-3">{i + 1}. {q.text}</p>
                          <div className="space-y-2">
                            {q.options.map((opt) => (
                              <label key={opt} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer text-sm">
                                <input type="radio" name={`r-${q.id}`} className="w-4 h-4 text-secondary" />
                                <span>{opt}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="writing" className="mt-0">
            <Card className="border-t-4 border-t-accent shadow-md">
              <CardContent className="p-6 md:p-8 flex flex-col gap-6">
                <div className="bg-accent/10 p-6 rounded-xl border border-accent/20">
                  <h3 className="font-bold text-xl mb-2">{wData.title}</h3>
                  <p className="text-lg">{wData.prompt}</p>
                </div>
                <Textarea 
                  placeholder="Type your essay here..."
                  className="min-h-[400px] text-lg p-6 font-serif resize-none focus-visible:ring-accent"
                />
                <div className="flex justify-end">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90" size="lg">Save Essay</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="speaking" className="mt-0">
            <Card className="border-t-4 border-t-destructive shadow-md">
              <CardContent className="p-6 md:p-12 flex flex-col items-center text-center gap-8">
                <h3 className="font-bold text-2xl">{sData.title}</h3>
                <p className="text-xl max-w-2xl">{sData.prompt}</p>
                
                <div className="w-48 h-48 rounded-full border-8 border-gray-100 flex items-center justify-center relative bg-white shadow-inner">
                  {isRecording && (
                    <div className="absolute inset-0 rounded-full border-8 border-destructive animate-pulse" />
                  )}
                  <div className="text-4xl font-mono font-bold">
                    {Math.floor(recordTimer / 60)}:{(recordTimer % 60).toString().padStart(2, '0')}
                  </div>
                </div>

                <div className="flex gap-4">
                  {!isRecording ? (
                    <Button onClick={startRecording} size="lg" className="gap-2 bg-destructive hover:bg-destructive/90 text-white rounded-full px-8 py-6 text-lg">
                      <Mic /> Start Recording
                    </Button>
                  ) : (
                    <Button onClick={stopRecording} size="lg" variant="outline" className="gap-2 border-destructive text-destructive hover:bg-destructive/10 rounded-full px-8 py-6 text-lg">
                      <Square /> Stop Recording
                    </Button>
                  )}
                </div>

                {recordedUrl && !isRecording && (
                  <div className="mt-8 p-6 bg-gray-50 rounded-xl w-full max-w-md border">
                    <p className="font-bold mb-4">Your Response</p>
                    <audio src={recordedUrl} controls className="w-full" />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </main>
    </div>
  );
}
