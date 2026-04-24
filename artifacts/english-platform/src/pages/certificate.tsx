import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Download, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function Certificate() {
  const { type } = useParams();
  const [userName, setUserName] = useState("Student");

  useEffect(() => {
    const name = localStorage.getItem("learnenglish_name");
    if (name) setUserName(name);
  }, []);

  const getTitle = () => {
    if (type?.startsWith('level-')) return `Level ${type.split('-')[1]} Proficiency`;
    if (type === 'football') return "Football English Challenge";
    if (type === 'toefl') return "TOEFL Simulation Completion";
    return "English Proficiency";
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col p-4 md:p-8 items-center justify-center print:bg-white print:p-0">
      <div className="w-full max-w-4xl flex justify-between mb-8 print:hidden">
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
        <div className="flex gap-4">
          <Button variant="outline" className="gap-2">
            <Share2 size={16} /> Share
          </Button>
          <Button onClick={handlePrint} className="gap-2 bg-primary">
            <Download size={16} /> Print / Save PDF
          </Button>
        </div>
      </div>

      <Card className="w-full max-w-4xl aspect-[1.414/1] bg-white border-[16px] border-double border-primary/20 shadow-2xl relative overflow-hidden print:shadow-none print:border-4">
        {/* Decorative corner pieces */}
        <div className="absolute top-0 left-0 w-32 h-32 border-b-8 border-r-8 border-accent rounded-br-full" />
        <div className="absolute top-0 right-0 w-32 h-32 border-b-8 border-l-8 border-accent rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 border-t-8 border-r-8 border-accent rounded-tr-full" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-t-8 border-l-8 border-accent rounded-tl-full" />

        <CardContent className="h-full p-12 flex flex-col items-center justify-center text-center relative z-10">
          <div className="mb-8 text-primary">
            <Award size={80} strokeWidth={1} />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 tracking-widest uppercase mb-4">
            Certificate of Achievement
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-8 italic">
            This certifies that
          </p>
          
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-8 border-b-2 border-gray-300 pb-2 px-16 inline-block">
            {userName}
          </h2>
          
          <p className="text-lg md:text-xl text-gray-600 mb-4 italic">
            has successfully completed the
          </p>
          
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-12">
            {getTitle()}
          </h3>
          
          <div className="flex w-full max-w-2xl justify-between items-end mt-auto px-12">
            <div className="flex flex-col items-center">
              <div className="w-48 border-b border-gray-400 mb-2 font-serif text-lg">
                {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <span className="text-sm text-gray-500 uppercase tracking-wider">Date</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-48 border-b border-gray-400 mb-2 font-serif text-2xl text-accent font-bold" style={{fontFamily: "'Dancing Script', cursive"}}>
                Elson Gjergji
              </div>
              <span className="text-sm text-gray-500 uppercase tracking-wider">Certified By</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
