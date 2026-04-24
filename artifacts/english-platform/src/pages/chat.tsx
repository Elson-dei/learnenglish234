import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, User, Bot, Loader2 } from "lucide-react";
import { useCreateOpenaiConversation, useListOpenaiMessages } from "@workspace/api-client-react";

export default function Chat() {
  const [userName] = useState(() => localStorage.getItem("learnenglish_name") || "Student");
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{role: string, content: string}>>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const createConvo = useCreateOpenaiConversation();
  const { data: history } = useListOpenaiMessages(conversationId || 0, { query: { enabled: !!conversationId } });
  const didInit = useRef(false);

  useEffect(() => {
    if (!didInit.current) {
      didInit.current = true;
      createConvo.mutate({ data: { title: "Chat with Teacher Antonela" } }, {
        onSuccess: (res) => setConversationId(res.id)
      });
    }
  }, []);

  useEffect(() => {
    if (history) {
      setMessages(history.map(h => ({ role: h.role, content: h.content })));
    }
  }, [history]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || !conversationId || isStreaming) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setIsStreaming(true);
    setMessages(prev => [...prev, { role: "assistant", content: "" }]); // placeholder

    try {
      const response = await fetch(`/api/openai/conversations/${conversationId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: userMsg })
      });

      if (!response.body) throw new Error("No body");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      
      let done = false;
      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6);
              if (dataStr === '[DONE]') continue;
              try {
                const data = JSON.parse(dataStr);
                if (data.content) {
                  setMessages(prev => {
                    const newMsgs = [...prev];
                    newMsgs[newMsgs.length - 1].content += data.content;
                    return newMsgs;
                  });
                }
                if (data.done) done = true;
              } catch (err) {}
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto p-4 max-w-4xl flex flex-col h-[calc(100vh-64px)]">
        <Card className="flex-1 flex flex-col shadow-lg border-2 overflow-hidden bg-white">
          <div className="bg-primary p-4 text-primary-foreground flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
              <Bot size={24} />
            </div>
            <div>
              <h2 className="font-bold text-xl">Teacher Antonela</h2>
              <p className="text-sm opacity-90">AI English Tutor</p>
            </div>
          </div>
          
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="text-primary" />
                </div>
                <div className="bg-muted p-4 rounded-2xl rounded-tl-sm max-w-[80%]">
                  <p>I'm Teacher Antonela, your personal English tutor. Ask me anything about English — grammar, vocabulary, pronunciation, or just practice your conversation skills!</p>
                </div>
              </div>
              
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === "user" ? "bg-accent/20" : "bg-primary/10"
                  }`}>
                    {msg.role === "user" ? <User size={16} className="text-accent" /> : <Bot size={16} className="text-primary" />}
                  </div>
                  <div className={`p-4 rounded-2xl max-w-[80%] ${
                    msg.role === "user" 
                      ? "bg-accent text-accent-foreground rounded-tr-sm" 
                      : "bg-muted text-foreground rounded-tl-sm"
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {isStreaming && i === messages.length - 1 && msg.role === "assistant" && (
                      <span className="inline-block w-2 h-4 bg-primary animate-pulse ml-1 align-middle" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-gray-50">
            <form onSubmit={handleSend} className="flex gap-2">
              <Input 
                value={input} 
                onChange={(e) => setInput(e.target.value)} 
                placeholder="Type your message in English..." 
                className="flex-1 py-6 text-lg bg-white"
                disabled={isStreaming || !conversationId}
              />
              <Button type="submit" size="icon" className="h-auto w-16" disabled={isStreaming || !conversationId || !input.trim()}>
                {isStreaming ? <Loader2 className="animate-spin" /> : <Send />}
              </Button>
            </form>
          </div>
        </Card>
      </main>
    </div>
  );
}
