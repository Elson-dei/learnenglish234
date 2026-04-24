import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Trophy, GraduationCap, MessageCircle, BookMarked, Library, Clapperboard } from "lucide-react";

const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  top: Math.random() * 100,
  left: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 5,
  duration: Math.random() * 3 + 2,
  type: i % 3 === 0 ? "★" : i % 3 === 1 ? "✦" : "·",
}));

export default function Home() {
  const levels = [
    { level: "A1", label: "Beginner", color: "from-green-400 to-emerald-500" },
    { level: "A2", label: "Elementary", color: "from-teal-400 to-cyan-500" },
    { level: "B1", label: "Intermediate", color: "from-blue-400 to-indigo-500" },
    { level: "B2", label: "Upper-Inter.", color: "from-violet-400 to-purple-500" },
    { level: "C1", label: "Advanced", color: "from-rose-400 to-pink-500" },
    { level: "C2", label: "Mastery", color: "from-amber-400 to-orange-500" },
  ];

  const features = [
    {
      href: "/chat",
      icon: <MessageCircle size={32} />,
      title: "Chat with Teacher Antonela",
      desc: "Practice real conversations with your AI English teacher.",
      gradient: "from-green-500 to-emerald-600",
      border: "border-green-200 hover:border-green-400",
      bg: "bg-green-50",
    },
    {
      href: "/football",
      icon: <Trophy size={32} />,
      title: "Football Quiz",
      desc: "Test your knowledge of the beautiful game in English.",
      gradient: "from-blue-500 to-cyan-600",
      border: "border-blue-200 hover:border-blue-400",
      bg: "bg-blue-50",
    },
    {
      href: "/toefl",
      icon: <GraduationCap size={32} />,
      title: "TOEFL Simulation",
      desc: "Practice Listening, Reading, Writing & Speaking with scoring.",
      gradient: "from-amber-500 to-orange-600",
      border: "border-amber-200 hover:border-amber-400",
      bg: "bg-amber-50",
    },
    {
      href: "/book",
      icon: <BookMarked size={32} />,
      title: "Romeo & Juliet",
      desc: "Read Shakespeare's classic play page by page in English.",
      gradient: "from-rose-500 to-pink-600",
      border: "border-rose-200 hover:border-rose-400",
      bg: "bg-rose-50",
    },
    {
      href: "/grammar",
      icon: <Library size={32} />,
      title: "Grammar Guide",
      desc: "All grammar topics explained with rules, examples and tips.",
      gradient: "from-indigo-500 to-violet-600",
      border: "border-indigo-200 hover:border-indigo-400",
      bg: "bg-indigo-50",
    },
    {
      href: "/cinema",
      icon: <Clapperboard size={32} />,
      title: "Cineplexx",
      desc: "Watch 7 top movies & dramas — trailers, cast & direct KissKH links.",
      gradient: "from-orange-500 to-red-600",
      border: "border-orange-300 hover:border-red-400",
      bg: "bg-orange-50",
      fire: true,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* ── Hero ───────────────────────────────── */}
      <section
        className="relative overflow-hidden py-28 px-4"
        style={{
          background: "linear-gradient(135deg, #0f0c29 0%, #1a1a4e 35%, #24243e 70%, #0f0c29 100%)",
        }}
      >
        {/* Stars */}
        {STARS.map((s) => (
          <span
            key={s.id}
            className="absolute select-none pointer-events-none"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              fontSize: `${s.size * 6}px`,
              color: s.id % 4 === 0 ? "#fde68a" : s.id % 4 === 1 ? "#a5f3fc" : s.id % 4 === 2 ? "#c4b5fd" : "#ffffff",
              animation: `${s.id % 2 === 0 ? "twinkle" : "twinkle2"} ${s.duration}s ${s.delay}s ease-in-out infinite`,
            }}
          >
            {s.type}
          </span>
        ))}

        {/* Floating large decorative stars */}
        {[
          { top: 15, left: 8, size: 28, color: "#fde68a", delay: 0 },
          { top: 70, left: 5, size: 22, color: "#a5f3fc", delay: 1 },
          { top: 20, left: 88, size: 26, color: "#c4b5fd", delay: 2 },
          { top: 75, left: 92, size: 20, color: "#fde68a", delay: 0.5 },
          { top: 45, left: 50, size: 18, color: "#ffffff", delay: 1.5 },
        ].map((s, i) => (
          <span
            key={`big-${i}`}
            className="absolute pointer-events-none select-none"
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              fontSize: `${s.size}px`,
              color: s.color,
              opacity: 0.6,
              animation: `float-star ${3 + i}s ${s.delay}s ease-in-out infinite`,
            }}
          >
            ★
          </span>
        ))}

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-cyan-300 font-semibold tracking-widest uppercase text-sm mb-4 opacity-80">
            ✦ Your Journey Starts Here ✦
          </p>
          <h1
            className="shimmer-text text-5xl md:text-7xl font-extrabold leading-tight mb-6"
            style={{ fontFamily: "'Nunito', sans-serif", letterSpacing: "-1px" }}
          >
            Welcome to the<br />English Portal
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            The most effective and joyful way to master the English language —
            from beginner to proficiency, guided by{" "}
            <span className="text-yellow-300 font-bold">Teacher Antonela</span>.
          </p>
        </div>
      </section>

      <main className="flex-1 bg-gradient-to-b from-slate-50 to-white px-4 py-16">

        {/* ── Feature Cards ─────────────────────── */}
        <div className="max-w-5xl mx-auto mb-20">
          <h2 className="text-3xl font-extrabold text-center mb-3 text-gray-800">Choose Your Activity</h2>
          <p className="text-center text-muted-foreground mb-10">Pick a challenge and start learning today</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
            {features.map((f: any) => (
              <Link key={f.href} href={f.href}>
                {f.fire ? (
                  <div className="hover-elevate cursor-pointer rounded-2xl h-full group overflow-hidden"
                    style={{
                      background: "linear-gradient(160deg,#1a0600,#2d0d00,#1a0600)",
                      border: "2px solid #ff6a00",
                      boxShadow: "0 0 18px #ff440066, 0 0 40px #ff220033",
                    }}>
                    <div className="p-6 flex flex-col items-center text-center gap-4">
                      <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-700 flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
                        style={{ boxShadow: "0 0 20px #ff440088" }}>
                        {f.icon}
                        {["🔥","✦","🔥"].map((e, i) => (
                          <span key={i} className="ember absolute text-xs pointer-events-none"
                            style={{
                              bottom: "90%", left: `${20 + i * 25}%`,
                              "--dur": `${1.2 + i * 0.4}s`,
                              "--delay": `${i * 0.3}s`,
                              "--drift": `${(i - 1) * 14}px`,
                            } as any} />
                        ))}
                      </div>
                      <h3 className="text-lg font-bold fire-text">{f.title}</h3>
                      <p className="text-sm text-orange-200">{f.desc}</p>
                    </div>
                  </div>
                ) : (
                  <Card className={`hover-elevate cursor-pointer border-2 ${f.border} transition-all h-full group`}>
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                        {f.icon}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">{f.title}</h3>
                      <p className="text-sm text-muted-foreground">{f.desc}</p>
                    </CardContent>
                  </Card>
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* ── Levels ────────────────────────────── */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-3 text-gray-800">Choose Your Level</h2>
          <p className="text-center text-muted-foreground mb-10">50 grammar & vocabulary questions per level</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
            {levels.map(({ level, label, color }) => (
              <Link key={level} href={`/quiz/${level}`}>
                <Card className="hover-elevate cursor-pointer overflow-hidden border-0 shadow-md group">
                  <div className={`bg-gradient-to-br ${color} p-6 text-white text-center`}>
                    <span className="block text-4xl font-black tracking-tight group-hover:scale-110 transition-transform inline-block">
                      {level}
                    </span>
                    <span className="block text-sm font-semibold mt-1 opacity-90">{label}</span>
                  </div>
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
