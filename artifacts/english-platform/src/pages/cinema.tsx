import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { Play, ExternalLink, Star, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  dur: 1.4 + Math.random() * 1.8,
  delay: Math.random() * 3,
  drift: (Math.random() - 0.5) * 40,
  size: 10 + Math.random() * 10,
}));

const MOVIES = [
  {
    id: 1,
    title: "Crash Landing on You",
    year: 2019,
    genre: ["Romance", "Drama"],
    rating: 9.2,
    color: "from-sky-800 to-blue-900",
    accent: "#38bdf8",
    emoji: "🪂",
    desc: "A South Korean heiress crash-lands in North Korea and falls in love with an army officer who risks everything to protect her.",
    cast: [
      { name: "Son Ye-jin", role: "Yoon Se-ri" },
      { name: "Hyun Bin", role: "Ri Jeong-hyeok" },
      { name: "Seo Ji-hye", role: "Seo Dan" },
      { name: "Kim Jung-hyun", role: "Gu Seung-jun" },
    ],
    trailer: "https://www.youtube.com/watch?v=SQCS2mJqyrU",
    watch: "https://kisskh.me/Drama/Crash-Landing-on-You?id=2",
  },
  {
    id: 2,
    title: "Goblin: The Lonely and Great God",
    year: 2016,
    genre: ["Fantasy", "Romance"],
    rating: 9.5,
    color: "from-violet-900 to-purple-950",
    accent: "#a78bfa",
    emoji: "🕯️",
    desc: "An immortal goblin needs a human bride to end his eternal life. He meets a girl who claims to be his destined bride and changes everything.",
    cast: [
      { name: "Gong Yoo", role: "Kim Shin (Goblin)" },
      { name: "Kim Go-eun", role: "Ji Eun-tak" },
      { name: "Lee Dong-wook", role: "Wang Yeo (Grim Reaper)" },
      { name: "Yoo In-na", role: "Kim Sun" },
    ],
    trailer: "https://www.youtube.com/watch?v=nHMhYHKO2AU",
    watch: "https://kisskh.me/Drama/Goblin?id=5",
  },
  {
    id: 3,
    title: "Descendants of the Sun",
    year: 2016,
    genre: ["Romance", "Action"],
    rating: 8.8,
    color: "from-emerald-800 to-teal-900",
    accent: "#34d399",
    emoji: "🪖",
    desc: "A special forces captain and a surgeon fall in love in a war zone, struggling with duty, danger, and the distance between them.",
    cast: [
      { name: "Song Joong-ki", role: "Yoo Si-jin" },
      { name: "Song Hye-kyo", role: "Kang Mo-yeon" },
      { name: "Jin Goo", role: "Seo Dae-young" },
      { name: "Kim Ji-won", role: "Yoon Myeong-joo" },
    ],
    trailer: "https://www.youtube.com/results?search_query=Descendants+of+the+Sun+official+trailer",
    watch: "https://kisskh.me/Drama/Descendants-of-the-Sun?id=1",
  },
  {
    id: 4,
    title: "My Love from the Star",
    year: 2013,
    genre: ["Romance", "Sci-Fi"],
    rating: 9.0,
    color: "from-amber-800 to-yellow-900",
    accent: "#fbbf24",
    emoji: "⭐",
    desc: "An alien who arrived on Earth 400 years ago falls in love with a top Hallyu actress just three months before he must leave for good.",
    cast: [
      { name: "Kim Soo-hyun", role: "Do Min-joon" },
      { name: "Jun Ji-hyun", role: "Cheon Song-yi" },
      { name: "Park Hae-jin", role: "Lee Hwi-kyung" },
      { name: "Yoo In-na", role: "Yoo Se-mi" },
    ],
    trailer: "https://www.youtube.com/results?search_query=My+Love+from+the+Star+official+trailer",
    watch: "https://kisskh.me/Drama/My-Love-From-the-Star?id=13",
  },
  {
    id: 5,
    title: "Vincenzo",
    year: 2021,
    genre: ["Crime", "Dark Comedy"],
    rating: 9.1,
    color: "from-rose-900 to-red-950",
    accent: "#fb7185",
    emoji: "🕴️",
    desc: "An Italian-Korean mafia lawyer returns to Korea and teams up with a tenacious lawyer to fight a corrupt conglomerate — with unorthodox methods.",
    cast: [
      { name: "Song Joong-ki", role: "Vincenzo Cassano" },
      { name: "Jeon Yeo-been", role: "Hong Cha-young" },
      { name: "Ok Taec-yeon", role: "Jang Han-seok" },
      { name: "Kim Yeo-jin", role: "Choi Myung-hee" },
    ],
    trailer: "https://www.youtube.com/results?search_query=Vincenzo+2021+official+trailer",
    watch: "https://kisskh.me/Drama/Vincenzo?id=47",
  },
  {
    id: 6,
    title: "It's Okay to Not Be Okay",
    year: 2020,
    genre: ["Romance", "Psychological"],
    rating: 9.3,
    color: "from-fuchsia-900 to-pink-950",
    accent: "#e879f9",
    emoji: "🦋",
    desc: "A psychiatric ward worker and a bestselling children's book author with antisocial personality disorder heal each other's emotional wounds.",
    cast: [
      { name: "Kim Soo-hyun", role: "Moon Gang-tae" },
      { name: "Seo Ye-ji", role: "Ko Moon-young" },
      { name: "Oh Jung-se", role: "Moon Sang-tae" },
      { name: "Park Gyu-young", role: "Nam Ju-ri" },
    ],
    trailer: "https://www.youtube.com/results?search_query=It's+Okay+to+Not+Be+Okay+official+trailer",
    watch: "https://kisskh.me/Drama/Its-Okay-to-Not-Be-Okay?id=33",
  },
  {
    id: 7,
    title: "Squid Game",
    year: 2021,
    genre: ["Thriller", "Survival"],
    rating: 9.0,
    color: "from-green-900 to-emerald-950",
    accent: "#4ade80",
    emoji: "🦑",
    desc: "456 people in financial despair accept an invitation to play children's games for a ₩45.6 billion prize — but losing means death.",
    cast: [
      { name: "Lee Jung-jae", role: "Seong Gi-hun (456)" },
      { name: "Park Hae-soo", role: "Cho Sang-woo (218)" },
      { name: "Wi Ha-joon", role: "Hwang Jun-ho" },
      { name: "HoYeon Jung", role: "Kang Sae-byeok (067)" },
    ],
    trailer: "https://www.youtube.com/watch?v=oqxAJKy0ii4",
    watch: "https://kisskh.me/Drama/Squid-Game?id=53",
  },
];

export default function Cinema() {
  const [active, setActive] = useState<number | null>(null);
  const movie = MOVIES.find((m) => m.id === active) ?? null;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#0a0a0a" }}>
      <Navbar />

      {/* ── Fire Hero ────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 px-4" style={{ background: "linear-gradient(180deg,#0a0a0a 0%,#1a0500 60%,#2d0a00 100%)" }}>
        {/* Ember particles */}
        {EMBERS.map((e) => (
          <span
            key={e.id}
            className="absolute pointer-events-none select-none"
            style={{
              left: `${e.left}%`,
              bottom: 0,
              fontSize: `${e.size}px`,
              animation: `ember-float ${e.dur}s ${e.delay}s ease-out infinite`,
              "--drift": `${e.drift}px`,
              "--dur": `${e.dur}s`,
              "--delay": `${e.delay}s`,
            } as any}
          >
            {e.id % 3 === 0 ? "🔥" : e.id % 3 === 1 ? "✦" : "·"}
          </span>
        ))}

        {/* Flame bar */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{ background: "linear-gradient(0deg,#ff4500cc 0%,transparent 100%)" }} />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-orange-400 font-semibold tracking-widest uppercase text-sm mb-4">🔥 Now Streaming</p>
          <h1 className="fire-text text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
            Cineplexx
          </h1>
          <p className="text-orange-200 text-lg md:text-xl opacity-80">
            7 top Korean dramas &amp; series — watch trailers &amp; stream directly on KissKH
          </p>
        </div>
      </section>

      {/* ── Movies Grid ──────────────────────────────── */}
      <main className="flex-1 px-4 py-12" style={{ background: "#0a0a0a" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {MOVIES.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(160deg,#111,#1a1a1a)",
                border: `1.5px solid ${m.accent}44`,
                boxShadow: `0 0 0 0 ${m.accent}00`,
                transition: "box-shadow .3s,transform .3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 28px ${m.accent}55, 0 0 60px ${m.accent}22`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
              onClick={() => setActive(m.id)}
            >
              {/* Poster gradient */}
              <div className={`h-44 bg-gradient-to-br ${m.color} flex flex-col items-center justify-center relative overflow-hidden`}>
                <span className="text-6xl mb-1" style={{ animation: "fire-flicker 3s ease-in-out infinite" }}>{m.emoji}</span>
                <div className="absolute bottom-0 left-0 right-0 h-12"
                  style={{ background: "linear-gradient(0deg,#111,transparent)" }} />
                <div className="absolute top-2 right-2 flex gap-1">
                  {m.genre.map((g) => (
                    <span key={g} className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: `${m.accent}33`, color: m.accent }}>
                      {g}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h2 className="text-white font-bold text-base leading-tight">{m.title}</h2>
                  <div className="flex items-center gap-1 shrink-0">
                    <Star size={12} style={{ color: "#fbbf24", fill: "#fbbf24" }} />
                    <span className="text-xs font-bold text-yellow-400">{m.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-3 line-clamp-2">{m.desc}</p>

                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 text-xs gap-1"
                    style={{ background: m.accent, color: "#000", fontWeight: 700 }}
                    onClick={(e) => { e.stopPropagation(); window.open(m.trailer, "_blank"); }}>
                    <Play size={12} /> Trailer
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 text-xs gap-1"
                    style={{ borderColor: m.accent, color: m.accent }}
                    onClick={(e) => { e.stopPropagation(); window.open(m.watch, "_blank"); }}>
                    <ExternalLink size={12} /> KissKH
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ── Movie Detail Modal ────────────────────────── */}
      {movie && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.88)" }}
          onClick={() => setActive(null)}>
          <div
            className="relative w-full max-w-xl rounded-3xl overflow-hidden"
            style={{ background: "#111", border: `2px solid ${movie.accent}66`, boxShadow: `0 0 60px ${movie.accent}44` }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`bg-gradient-to-br ${movie.color} p-8 flex flex-col items-center text-center relative`}>
              <button className="absolute top-4 right-4 text-white opacity-60 hover:opacity-100"
                onClick={() => setActive(null)}>
                <X size={22} />
              </button>
              <span className="text-7xl mb-3">{movie.emoji}</span>
              <h2 className="text-white text-2xl font-extrabold">{movie.title}</h2>
              <p className="text-sm mt-1" style={{ color: movie.accent }}>{movie.year} · {movie.genre.join(" / ")}</p>
            </div>

            <div className="p-6">
              <p className="text-gray-300 text-sm mb-5 leading-relaxed">{movie.desc}</p>

              {/* Cast */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <Users size={15} style={{ color: movie.accent }} />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: movie.accent }}>Cast</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {movie.cast.map((c) => (
                    <div key={c.name} className="rounded-xl p-3" style={{ background: `${movie.accent}11`, border: `1px solid ${movie.accent}33` }}>
                      <p className="text-white text-sm font-bold leading-tight">{c.name}</p>
                      <p className="text-xs mt-0.5" style={{ color: movie.accent }}>{c.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3">
                <a href={movie.trailer} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button className="w-full gap-2 font-bold"
                    style={{ background: movie.accent, color: "#000" }}>
                    <Play size={16} /> Watch Trailer
                  </Button>
                </a>
                <a href={movie.watch} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button variant="outline" className="w-full gap-2 font-bold"
                    style={{ borderColor: movie.accent, color: movie.accent }}>
                    <ExternalLink size={16} /> Watch on KissKH
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
