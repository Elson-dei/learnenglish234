import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useState } from "react";
import { Play, ExternalLink, Star, X, Film } from "lucide-react";

const EMBERS = Array.from({ length: 26 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  dur: 1.6 + Math.random() * 2.2,
  delay: Math.random() * 4,
  drift: (Math.random() - 0.5) * 50,
  big: i % 5 === 0,
}));

type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  desc: string;
  poster: string;
  backdrop: string;
  cast: { name: string; role: string }[];
  trailer: string;
  sflix: string;
};

const MOVIES: Movie[] = [
  {
    id: 1,
    title: "The Dark Knight",
    year: 2008,
    genre: ["Action", "Crime", "Thriller"],
    rating: 9.0,
    desc: "When the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham. Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "#1a1a2e",
    cast: [
      { name: "Christian Bale", role: "Bruce Wayne / Batman" },
      { name: "Heath Ledger", role: "The Joker" },
      { name: "Aaron Eckhart", role: "Harvey Dent" },
      { name: "Maggie Gyllenhaal", role: "Rachel Dawes" },
    ],
    trailer: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    sflix: "https://www.google.com/search?q=watch+The+Dark+Knight+2008+full+movie+free+online",
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    genre: ["Sci-Fi", "Thriller", "Action"],
    rating: 8.8,
    desc: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop: "#0d1b2a",
    cast: [
      { name: "Leonardo DiCaprio", role: "Dom Cobb" },
      { name: "Joseph Gordon-Levitt", role: "Arthur" },
      { name: "Elliot Page", role: "Ariadne" },
      { name: "Tom Hardy", role: "Eames" },
    ],
    trailer: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    sflix: "https://www.google.com/search?q=watch+Inception+2010+full+movie+free+online",
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genre: ["Sci-Fi", "Drama", "Adventure"],
    rating: 8.7,
    desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival. One of the most visually stunning films ever made.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "#0a0a1a",
    cast: [
      { name: "Matthew McConaughey", role: "Cooper" },
      { name: "Anne Hathaway", role: "Brand" },
      { name: "Jessica Chastain", role: "Murph" },
      { name: "Michael Caine", role: "Prof. Brand" },
    ],
    trailer: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    sflix: "https://www.google.com/search?q=watch+Interstellar+2014+full+movie+free+online",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    year: 2019,
    genre: ["Action", "Sci-Fi", "Adventure"],
    rating: 8.4,
    desc: "After Thanos wipes out half of all life in the universe, the remaining Avengers must reassemble for one final mission to undo his actions and restore order.",
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdrop: "#1a0a1a",
    cast: [
      { name: "Robert Downey Jr.", role: "Tony Stark / Iron Man" },
      { name: "Chris Evans", role: "Steve Rogers / Cap. America" },
      { name: "Mark Ruffalo", role: "Bruce Banner / Hulk" },
      { name: "Scarlett Johansson", role: "Natasha Romanoff" },
    ],
    trailer: "https://www.youtube.com/watch?v=TcMBFSGVi1c",
    sflix: "https://www.google.com/search?q=watch+Avengers+Endgame+2019+full+movie+free+online",
  },
  {
    id: 5,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: ["Drama", "Crime"],
    rating: 9.3,
    desc: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency. The greatest movie ever made according to IMDB.",
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    backdrop: "#1a1206",
    cast: [
      { name: "Tim Robbins", role: "Andy Dufresne" },
      { name: "Morgan Freeman", role: "Ellis Boyd 'Red' Redding" },
      { name: "Bob Gunton", role: "Warden Norton" },
      { name: "William Sadler", role: "Heywood" },
    ],
    trailer: "https://www.youtube.com/watch?v=6hB3S9bIaco",
    sflix: "https://www.google.com/search?q=watch+Shawshank+Redemption+full+movie+free+online",
  },
  {
    id: 6,
    title: "Titanic",
    year: 1997,
    genre: ["Romance", "Drama", "Disaster"],
    rating: 7.9,
    desc: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    backdrop: "#0a1a2a",
    cast: [
      { name: "Leonardo DiCaprio", role: "Jack Dawson" },
      { name: "Kate Winslet", role: "Rose DeWitt Bukater" },
      { name: "Billy Zane", role: "Cal Hockley" },
      { name: "Kathy Bates", role: "Molly Brown" },
    ],
    trailer: "https://www.youtube.com/watch?v=2e-eXJ6HgkQ",
    sflix: "https://www.google.com/search?q=watch+Titanic+1997+full+movie+free+online",
  },
  {
    id: 7,
    title: "The Godfather",
    year: 1972,
    genre: ["Crime", "Drama"],
    rating: 9.2,
    desc: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son. A cinematic masterpiece.",
    poster: "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsLlegkAozFdb.jpg",
    backdrop: "#120a06",
    cast: [
      { name: "Marlon Brando", role: "Don Vito Corleone" },
      { name: "Al Pacino", role: "Michael Corleone" },
      { name: "James Caan", role: "Sonny Corleone" },
      { name: "Diane Keaton", role: "Kay Adams" },
    ],
    trailer: "https://www.youtube.com/watch?v=sY1S34973zA",
    sflix: "https://www.google.com/search?q=watch+The+Godfather+1972+full+movie+free+online",
  },
];

export default function Cinema() {
  const [active, setActive] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Set<number>>(new Set());
  const movie = MOVIES.find((m) => m.id === active) ?? null;

  function handleImgError(id: number) {
    setImgErrors((prev) => new Set(prev).add(id));
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#080808" }}>
      <Navbar />

      {/* ── Fire Hero ─────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 px-4"
        style={{
          background:
            "linear-gradient(180deg,#080808 0%,#1c0800 55%,#2e0e00 100%)",
        }}
      >
        {EMBERS.map((e) => (
          <span
            key={e.id}
            className="absolute pointer-events-none select-none"
            style={{
              left: `${e.left}%`,
              bottom: 0,
              fontSize: e.big ? "18px" : "11px",
              animation: `ember-float ${e.dur}s ${e.delay}s ease-out infinite`,
              "--drift": `${e.drift}px`,
              "--dur": `${e.dur}s`,
              "--delay": `${e.delay}s`,
            } as React.CSSProperties & Record<string, string>}
          >
            {e.id % 4 === 0 ? "🔥" : e.id % 4 === 1 ? "✦" : e.id % 4 === 2 ? "·" : "★"}
          </span>
        ))}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(0deg,#ff4500bb 0%,transparent 100%)",
          }}
        />
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-orange-400 font-bold tracking-widest uppercase text-sm mb-5">
            <Film size={16} /> Hollywood Classics &amp; Blockbusters
          </div>
          <h1
            className="fire-text text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "'Nunito', sans-serif" }}
          >
            Cineplexx
          </h1>
          <p className="text-orange-100 text-lg md:text-xl opacity-75 max-w-xl mx-auto">
            7 iconic English films — watch the trailer and explore the full cast
          </p>
        </div>
      </section>

      {/* ── Movie Grid ────────────────────────── */}
      <main className="flex-1 px-4 py-14" style={{ background: "#080808" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-5">
          {MOVIES.map((m) => (
            <div
              key={m.id}
              onClick={() => setActive(m.id)}
              className="rounded-2xl overflow-hidden cursor-pointer group"
              style={{
                background: "#111",
                border: "1.5px solid #333",
                transition: "transform .25s, box-shadow .25s, border-color .25s",
              }}
              onMouseEnter={(el) => {
                el.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
                el.currentTarget.style.boxShadow = "0 20px 50px rgba(255,80,0,0.3)";
                el.currentTarget.style.borderColor = "#ff6a00";
              }}
              onMouseLeave={(el) => {
                el.currentTarget.style.transform = "";
                el.currentTarget.style.boxShadow = "";
                el.currentTarget.style.borderColor = "#333";
              }}
            >
              {/* Poster */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "2/3" }}>
                {imgErrors.has(m.id) ? (
                  <div
                    className="w-full h-full flex flex-col items-center justify-center"
                    style={{ background: m.backdrop }}
                  >
                    <Film size={40} className="text-orange-400 mb-2" />
                    <span className="text-white text-xs font-bold text-center px-2">{m.title}</span>
                  </div>
                ) : (
                  <img
                    src={m.poster}
                    alt={m.title}
                    className="w-full h-full object-cover"
                    onError={() => handleImgError(m.id)}
                  />
                )}
                {/* Overlay on hover */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100"
                  style={{
                    background: "rgba(0,0,0,0.75)",
                    transition: "opacity .25s",
                  }}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ background: "#ff4500", boxShadow: "0 0 24px #ff450088" }}>
                    <Play size={24} className="text-white ml-1" />
                  </div>
                  <span className="text-white text-sm font-bold">View Details</span>
                </div>
                {/* Rating badge */}
                <div
                  className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold"
                  style={{ background: "rgba(0,0,0,0.85)", color: "#fbbf24" }}
                >
                  <Star size={10} fill="#fbbf24" />
                  {m.rating}
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <h2 className="text-white font-bold text-sm leading-tight mb-1 line-clamp-2">{m.title}</h2>
                <p className="text-gray-500 text-xs">{m.year} · {m.genre[0]}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ── Detail Modal ──────────────────────── */}
      {movie && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.92)" }}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl overflow-hidden"
            style={{
              background: "#111",
              border: "2px solid #ff4500aa",
              boxShadow: "0 0 80px #ff450055, 0 0 160px #ff220022",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 text-white opacity-60 hover:opacity-100 bg-black/40 rounded-full p-1"
              onClick={() => setActive(null)}
            >
              <X size={22} />
            </button>

            {/* Top: poster + info */}
            <div className="flex gap-0">
              {/* Poster col */}
              <div className="w-40 shrink-0">
                {imgErrors.has(movie.id) ? (
                  <div
                    className="w-full h-full min-h-[240px] flex items-center justify-center"
                    style={{ background: movie.backdrop }}
                  >
                    <Film size={36} className="text-orange-400" />
                  </div>
                ) : (
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                    style={{ minHeight: 240 }}
                    onError={() => handleImgError(movie.id)}
                  />
                )}
              </div>

              {/* Info col */}
              <div
                className="flex-1 p-6"
                style={{
                  background: `linear-gradient(135deg, ${movie.backdrop}cc, #111)`,
                }}
              >
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {movie.genre.map((g) => (
                    <span
                      key={g}
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: "#ff450033", color: "#ff8844" }}
                    >
                      {g}
                    </span>
                  ))}
                </div>
                <h2 className="text-white text-2xl font-extrabold leading-tight mb-1">{movie.title}</h2>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-gray-400 text-sm">{movie.year}</span>
                  <span className="flex items-center gap-1 text-yellow-400 font-bold text-sm">
                    <Star size={13} fill="#fbbf24" /> {movie.rating} / 10
                  </span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{movie.desc}</p>
              </div>
            </div>

            {/* Cast */}
            <div className="p-6 pt-4">
              <h3
                className="text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: "#ff8844" }}
              >
                Cast
              </h3>
              <div className="grid grid-cols-2 gap-2 mb-5">
                {movie.cast.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-xl p-3"
                    style={{
                      background: "#1a1a1a",
                      border: "1px solid #2a2a2a",
                    }}
                  >
                    <p className="text-white text-sm font-bold leading-tight">{c.name}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#ff8844" }}>
                      {c.role}
                    </p>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <a href={movie.trailer} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <button
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-95"
                    style={{ background: "#ff4500", color: "#fff" }}
                  >
                    <Play size={16} /> Watch Trailer
                  </button>
                </a>
                <a href={movie.sflix} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <button
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-95"
                    style={{
                      background: "transparent",
                      color: "#4ade80",
                      border: "2px solid #4ade80",
                    }}
                  >
                    <ExternalLink size={16} /> Watch Free Online
                  </button>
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
