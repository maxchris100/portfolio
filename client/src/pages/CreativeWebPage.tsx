import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlay,
  FaPause,
  FaGamepad,
  FaCode,
  FaEnvelope,
  FaVolumeUp,
  FaVolumeMute,
  FaStar,
  FaSkull,
  FaFire,
  FaArrowLeft,
  FaCheckCircle,
  FaMusic,
  FaBolt,
  FaMagic,
  FaDesktop
} from "react-icons/fa";

// Interface for Game Item
interface GameProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  genre: string;
  releaseYear: string;
  platforms: string[];
  coverImage: string;
  description: string;
  features: string[];
  stats: {
    attack: number; // Graphics / Action
    magic: number;  // Tech / Systems
    defense: number;// Stability / Polish
    agility: number;// Frame Rate / Performance
    luck: number;   // Innovation
  };
}

const GAME_PROJECTS: GameProject[] = [
  {
    id: "metaphor-shadow",
    title: "METAPHOR OF THE SHADOW",
    subtitle: "Personal X Cyberpunk RPG",
    category: "PALACE 01",
    genre: "Turn-Based Anime RPG",
    releaseYear: "2025 Q3",
    platforms: ["PS5", "STEAM", "SWITCH 2"],
    coverImage: "/p5_cover1.jpg",
    description:
      "Enter Neo-Shibuya where shadows govern reality. Lead a squad of rebel coders to hack corrupt mega-corporations using tactical turn-based combat and Personal X skills.",
    features: [
      "Custom 120 FPS Anime Cel-Shading Engine",
      "Dynamic Tactical Turn-Based Combo Systems",
      "Deep Social Link Storylines with Tokyo NPCs",
      "Adaptive Acid Jazz & Synth Rock OST"
    ],
    stats: { attack: 98, magic: 95, defense: 88, agility: 96, luck: 90 }
  },
  {
    id: "velvet-codex",
    title: "VELVET CODEX",
    subtitle: "Arcane Combat Action",
    category: "PALACE 02",
    genre: "Hack & Slash Rogue-lite",
    releaseYear: "AVAILABLE NOW",
    platforms: ["STEAM", "EPIC", "PS5"],
    coverImage: "/p5_cover2.jpg",
    description:
      "A fast-paced dark magic action combat game where players splice spell codes in real-time to trigger devastating elemental combos inside infinite procedural dungeons.",
    features: [
      "Real-Time Spell Scripting System",
      "Procedural Velvet Room Dungeons",
      "High-Speed Animation Cancel Combos",
      "Co-op Boss Raid Arena Mode"
    ],
    stats: { attack: 96, magic: 99, defense: 82, agility: 94, luck: 89 }
  },
  {
    id: "neon-heist",
    title: "NEON HEIST: PHANTOM STRIKE",
    subtitle: "Anime Tactical Co-Op",
    category: "PALACE 03",
    genre: "Stealth Action Strategy",
    releaseYear: "IN DEVELOPMENT",
    platforms: ["PC", "CONSOLES"],
    coverImage: "/p5_hero.jpg",
    description:
      "Execute high-stakes digital heists in a futuristic metropolis. Combine stealth traversal, hacking skills, and explosive synchronized strikes.",
    features: [
      "Seamless 4-Player Co-op Heist Missions",
      "Interactive Hackable Environment Grid",
      "Customizable Phantom Masks & Abilities",
      "Competitive Time Attack Leaderboards"
    ],
    stats: { attack: 91, magic: 93, defense: 90, agility: 98, luck: 94 }
  }
];

const DEV_CREW = [
  {
    alias: "JOKER",
    realName: "Christian Maximillian",
    role: "Studio Director & Architect",
    specialty: "Full-Stack Engine Architecture & Personal X UI",
    level: 99,
    persona: "Satanael / React 19",
    quote: "We don't make mundane software. We steal the user's heart."
  },
  {
    alias: "SKULL",
    realName: "Ryuji Sakamoto (Eng)",
    role: "Combat Physics & Graphics Lead",
    specialty: "WebGL, Shaders & 120 FPS Optimization",
    level: 92,
    persona: "Captain Kidd / Three.js",
    quote: "120 FPS or BUST! Let's blast through latency!"
  },
  {
    alias: "MONA",
    realName: "Morgana (System)",
    role: "UI/UX & Sound Alchemist",
    specialty: "Interactive Audio Synthesis & Motion",
    level: 88,
    persona: "Zorro / Web Audio API",
    quote: "Go to sleep after you test our game prototypes!"
  },
  {
    alias: "PANTHER",
    realName: "Ann Takamaki (Art)",
    role: "Lead Concept & VFX Artist",
    specialty: "Cel-Shading, Comic Cuts & Graphic Design",
    level: 90,
    persona: "Carmen / Canvas 2D",
    quote: "Creating visual styles that command instant attention."
  }
];

export default function CreativeWebPage() {
  const [activeTab, setActiveTab] = useState<string>("GAMES");
  const [selectedGame, setSelectedGame] = useState<GameProject | null>(GAME_PROJECTS[0]);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [bgmPlaying, setBgmPlaying] = useState<boolean>(true);
  const [callingCardSent, setCallingCardSent] = useState<boolean>(false);
  const [callingCardText, setCallingCardText] = useState<string>("");
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");

  // Web Audio SFX Synth & MP3 BGM Audio References
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize creative-web-background.mp3 with volume 0.2, page-only scoping & tab visibility control
  useEffect(() => {
    const audio = new Audio("/creative-web-background.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = "auto";
    bgmAudioRef.current = audio;

    let userWantsBgm = true;

    const startPlaying = () => {
      if (!userWantsBgm || document.hidden) return;
      audio.play().then(() => {
        setBgmPlaying(true);
      }).catch(() => { });
    };

    // Auto-play on mount or first user interaction (click, keydown, pointerdown, touchstart)
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setBgmPlaying(true);
        })
        .catch(() => {
          // Autoplay blocked by browser policy until user interaction
          const handleFirstInteraction = () => {
            if (userWantsBgm && !document.hidden) {
              startPlaying();
            }
            window.removeEventListener("click", handleFirstInteraction);
            window.removeEventListener("pointerdown", handleFirstInteraction);
            window.removeEventListener("touchstart", handleFirstInteraction);
            window.removeEventListener("keydown", handleFirstInteraction);
          };
          window.addEventListener("click", handleFirstInteraction);
          window.addEventListener("pointerdown", handleFirstInteraction);
          window.addEventListener("touchstart", handleFirstInteraction);
          window.addEventListener("keydown", handleFirstInteraction);
        });
    }

    // Tab Visibility Change Event: Pause when browser tab is inactive/hidden, resume when active
    const handleVisibilityChange = () => {
      if (document.hidden) {
        audio.pause();
      } else {
        if (bgmAudioRef.current && userWantsBgm) {
          audio.play().catch(() => { });
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // CLEANUP ON UNMOUNT: Stop & destroy audio immediately when leaving /creative-web page
    return () => {
      userWantsBgm = false;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      audio.pause();
      audio.currentTime = 0;
      bgmAudioRef.current = null;
    };
  }, []);

  // Advanced Web Audio SFX Synthesizer (Click, Hover, Select, Submit)
  const playClickSfx = (type: "click" | "hover" | "select" | "submit" = "click") => {
    if (!soundEnabled) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const now = ctx.currentTime;

      if (type === "hover") {
        // High subtle tick on hover
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1000, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.03);
      } else if (type === "click") {
        // Punchy Arcade Slash Blip
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1800, now + 0.07);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === "select") {
        // High-energy arpeggio dual tone
        [1000, 1400, 1900].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + idx * 0.025);
          gain.gain.setValueAtTime(0.09, now + idx * 0.025);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.025 + 0.05);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.025);
          osc.stop(now + idx * 0.025 + 0.05);
        });
      } else if (type === "submit") {
        // Ascending calling card transmit chord blast
        [400, 750, 1150, 1600].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(freq, now + idx * 0.04);
          gain.gain.setValueAtTime(0.1, now + idx * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.04);
          osc.stop(now + idx * 0.04 + 0.12);
        });
      }
    } catch {
      // Audio context fallback
    }
  };

  // BGM Player for creative-web-background.mp3 (Volume 0.4)
  const toggleBgm = () => {
    playClickSfx("click");
    const audio = bgmAudioRef.current;
    if (!audio) return;

    if (bgmPlaying) {
      audio.pause();
      setBgmPlaying(false);
    } else {
      audio.volume = 0.4;
      audio.play()
        .then(() => setBgmPlaying(true))
        .catch((err) => console.log("BGM play error:", err));
    }
  };

  const handleNavClick = (tab: string) => {
    playClickSfx("select");
    setActiveTab(tab);
  };

  const handleSendCard = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSfx("submit");
    setCallingCardSent(true);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white selection:bg-[#ff0033] selection:text-white relative overflow-hidden font-p5-body pb-20">
      {/* Dynamic Red Halftone Dot Grid */}
      <div className="fixed inset-0 bg-p5-dots opacity-40 pointer-events-none z-0"></div>

      {/* Personal X Dynamic Background Slash Lines */}
      <div className="fixed -top-40 -left-40 w-[140%] h-[140%] pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[150%] h-32 bg-[#ff0033] opacity-20 -rotate-12 transform blur-sm"></div>
        <div className="absolute top-2/3 -left-20 w-[150%] h-48 bg-white opacity-5 -rotate-12 transform"></div>
        <div className="absolute top-1/2 -left-20 w-[150%] h-12 bg-[#ffe600] opacity-15 -rotate-12 transform"></div>
      </div>

      {/* TOP STATUS BAR */}
      <header className="relative z-30 pt-4 px-4 sm:px-8 flex flex-wrap justify-between items-center border-b-4 border-[#ff0033] bg-[#0a0a0c]/90 backdrop-blur-md">
        <div className="flex items-center gap-4 py-2">
          <Link
            to="/"
            onClick={() => playClickSfx("click")}
            onMouseEnter={() => playClickSfx("hover")}
            className="group flex items-center gap-2 bg-[#ff0033] text-white font-p5-heading text-xl px-4 py-1.5 -skew-x-12 hover:bg-white hover:text-black transition-all shadow-[4px_4px_0px_#000]"
          >
            <span className="skew-x-12 flex items-center gap-2">
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> ESCAPE PALACE
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-2 text-xs font-p5-heading uppercase text-zinc-400">
            <span className="bg-[#ffe600] text-black px-2 py-0.5 font-bold -skew-x-6">DATE</span>
            <span className="text-white tracking-widest">4/11 (THU) AFTER SCHOOL</span>
            <span className="text-[#ff0033] ml-3 font-bold">● PALACE ALERT: 99%</span>
          </div>
        </div>

        <div className="flex items-center gap-3 py-2">
          {/* BGM Synthesizer Button */}
          <button
            onClick={toggleBgm}
            onMouseEnter={() => playClickSfx("hover")}
            className={`flex items-center gap-2 font-p5-heading text-xs px-4 py-1.5 -skew-x-6 border-2 transition-all shadow-[3px_3px_0px_#000] ${bgmPlaying
              ? "bg-[#ff0033] text-white border-black animate-pulse"
              : "bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-[#ffe600] hover:text-white"
              }`}
          >
            <span className="skew-x-6 flex items-center gap-2">
              {bgmPlaying ? (
                <>
                  <FaPause className="text-[#ffe600]" /> BGM: PLAYING (ACID JAZZ)
                  <span className="flex gap-0.5 h-3 items-end ml-1">
                    <span className="w-1 bg-[#ffe600] h-full animate-bounce"></span>
                    <span className="w-1 bg-white h-2 animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                    <span className="w-1 bg-[#ffe600] h-3 animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                  </span>
                </>
              ) : (
                <>
                  <FaMusic className="text-[#ff0033]" /> PLAY BGM MUSIC
                </>
              )}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              if (!soundEnabled) playClickSfx("click");
            }}
            onMouseEnter={() => playClickSfx("hover")}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 text-zinc-300 px-3 py-1 text-xs font-p5-heading uppercase -skew-x-6 hover:border-[#ff0033] hover:text-white transition-all"
          >
            <span className="skew-x-6 flex items-center gap-1.5">
              {soundEnabled ? (
                <>
                  <FaVolumeUp className="text-[#ff0033]" /> SFX: ON
                </>
              ) : (
                <>
                  <FaVolumeMute className="text-zinc-500" /> SFX: OFF
                </>
              )}
            </span>
          </button>

          <span className="bg-[#ff0033] text-white font-p5-heading text-sm px-3 py-1 -skew-x-6 shadow-[3px_3px_0px_#000]">
            PERSONAL X STUDIO
          </span>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-10 pb-8 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Hero Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#ffe600] text-black font-p5-heading text-lg md:text-xl px-4 py-1 -skew-x-12 shadow-[4px_4px_0px_#000] border-2 border-black">
              <FaStar className="animate-spin text-black" style={{ animationDuration: '6s' }} />
              <span className="skew-x-12 tracking-wide font-black">PERSONAL X GAME DEV STUDIO</span>
            </div>

            {/* Skewed Header Title */}
            <div className="relative">
              <h1 className="text-6xl sm:text-7xl md:text-8xl font-p5-heading leading-none tracking-wider uppercase text-white drop-shadow-[6px_6px_0px_#ff0033]">
                PHANTOM X <br />
                <span className="text-[#ff0033] bg-white text-black px-3 inline-block -skew-x-12 transform shadow-[8px_8px_0px_#ff0033]">
                  GAME STUDIO
                </span>
              </h1>
            </div>

            {/* Dialogue Cutout Speech Bubble */}
            <div className="relative bg-[#121215] border-4 border-white p-5 rounded-none shadow-[8px_8px_0px_#ff0033] max-w-2xl transform -skew-x-2">
              <div className="absolute -top-4 left-6 bg-[#ff0033] text-white font-p5-marker text-xs px-3 py-0.5 uppercase tracking-widest -skew-x-6 border border-black">
                PRODUCER's NOTE // JOKER
              </div>
              <p className="text-zinc-200 text-lg md:text-xl font-medium leading-relaxed mt-1">
                "We blend rebellious visual design, high-frequency gameplay physics, and unbreakable code to <span className="text-[#ff0033] font-bold underline">steal your players' hearts</span>."
              </p>
            </div>

            {/* Stats Counter Bar */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="bg-[#18181c] border-2 border-zinc-700 px-4 py-2 -skew-x-6 shadow-[4px_4px_0px_#000]">
                <div className="text-xs text-zinc-400 font-p5-heading tracking-widest">GAMES PRODUCED</div>
                <div className="text-2xl font-p5-heading text-[#ffe600]">12 PALACES</div>
              </div>
              <div className="bg-[#18181c] border-2 border-zinc-700 px-4 py-2 -skew-x-6 shadow-[4px_4px_0px_#000]">
                <div className="text-xs text-zinc-400 font-p5-heading tracking-widest">TARGET FRAME RATE</div>
                <div className="text-2xl font-p5-heading text-[#ff0033]">120 FPS LOCKED</div>
              </div>
              <div className="bg-[#18181c] border-2 border-zinc-700 px-4 py-2 -skew-x-6 shadow-[4px_4px_0px_#000]">
                <div className="text-xs text-zinc-400 font-p5-heading tracking-widest">CREATIVE SATISFACTION</div>
                <div className="text-2xl font-p5-heading text-white">99.9% MAX</div>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Poster Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative group p-2 bg-[#ff0033] -skew-x-3 transform shadow-[12px_12px_0px_#000] border-4 border-black">
              <div className="relative overflow-hidden border-2 border-black">
                <img
                  src="/p5_hero.jpg"
                  alt="Phantom X Studio Poster"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <span className="bg-[#ffe600] text-black font-p5-heading text-sm px-2 py-0.5 -skew-x-6">STUDIO MOTTO</span>
                    <h3 className="text-white font-p5-heading text-2xl tracking-wider uppercase mt-1">TAKE YOUR HEART</h3>
                  </div>
                  <span className="bg-black text-[#ff0033] font-p5-marker text-xs px-2 py-1 border border-[#ff0033]">
                    PERSONAL X ERA
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* COMMAND MENU TABS */}
      <section className="relative z-20 my-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="bg-[#121215] border-y-4 border-[#ff0033] p-4 shadow-[10px_10px_0px_#000]">
          <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4">
            <div className="font-p5-heading text-2xl text-[#ffe600] flex items-center gap-2">
              <FaGamepad className="text-[#ff0033]" /> COMMAND SELECT:
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-4">
              {[
                { id: "GAMES", label: "01. PALACE GAMES", icon: FaGamepad },
                { id: "CREW", label: "02. PHANTOM CREW", icon: FaSkull },
                { id: "TECH", label: "03. ENGINE TECH", icon: FaCode },
                { id: "CARD", label: "04. CALLING CARD", icon: FaEnvelope }
              ].map((menu) => {
                const Icon = menu.icon;
                const isActive = activeTab === menu.id;
                return (
                  <button
                    key={menu.id}
                    onClick={() => handleNavClick(menu.id)}
                    onMouseEnter={() => playClickSfx("hover")}
                    className={`font-p5-heading text-lg sm:text-xl px-5 py-2 -skew-x-12 transition-all flex items-center gap-2 transform active:scale-95 ${isActive
                      ? "bg-[#ff0033] text-white shadow-[5px_5px_0px_#ffe600] translate-x-1 -translate-y-1 font-bold"
                      : "bg-zinc-900 text-zinc-300 hover:bg-white hover:text-black hover:shadow-[5px_5px_0px_#ff0033]"
                      }`}
                  >
                    <span className="skew-x-12 flex items-center gap-2">
                      <Icon className={isActive ? "text-[#ffe600]" : "text-zinc-500"} />
                      {menu.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MAIN TAB CONTENT AREA */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 min-h-[500px]">
        <AnimatePresence mode="wait">

          {/* TAB 1: PALACE GAMES */}
          {activeTab === "GAMES" && (
            <motion.div
              key="GAMES"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-10"
            >
              {/* Header Title */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b-2 border-zinc-800 pb-4 gap-4">
                <div>
                  <span className="bg-[#ff0033] text-white font-p5-heading text-sm px-3 py-0.5 -skew-x-6">
                    PROJECT ARCHIVE
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-p5-heading uppercase text-white mt-1">
                    FEATURED PALACES & GAME RELEASES
                  </h2>
                </div>
                <div className="text-zinc-400 text-sm font-p5-heading tracking-widest">
                  SELECT A GAME TO INSPECT STATS & SPECS
                </div>
              </div>

              {/* Game Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {GAME_PROJECTS.map((game) => {
                  const isSelected = selectedGame?.id === game.id;
                  return (
                    <div
                      key={game.id}
                      onClick={() => {
                        playClickSfx("select");
                        setSelectedGame(game);
                      }}
                      onMouseEnter={() => playClickSfx("hover")}
                      className={`cursor-pointer group relative bg-[#141418] border-4 transition-all transform hover:-translate-y-2 ${isSelected
                        ? "border-[#ff0033] shadow-[10px_10px_0px_#ffe600]"
                        : "border-zinc-800 hover:border-white shadow-[6px_6px_0px_#000]"
                        }`}
                    >
                      {/* Top Category Badge */}
                      <div className="absolute top-3 left-3 z-10 bg-[#ff0033] text-white font-p5-heading text-sm px-3 py-0.5 -skew-x-12 shadow-[3px_3px_0px_#000]">
                        {game.category}
                      </div>

                      <div className="absolute top-3 right-3 z-10 bg-[#ffe600] text-black font-p5-heading text-xs px-2 py-0.5 -skew-x-6 font-black">
                        {game.genre}
                      </div>

                      {/* Game Image */}
                      <div className="relative aspect-video overflow-hidden border-b-4 border-black">
                        <img
                          src={game.coverImage}
                          alt={game.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                      </div>

                      {/* Card Info */}
                      <div className="p-5 space-y-3">
                        <div className="text-xs text-[#ff0033] font-p5-heading tracking-widest font-bold">
                          RELEASE: {game.releaseYear}
                        </div>
                        <h3 className="text-2xl font-p5-heading uppercase text-white group-hover:text-[#ffe600] transition-colors leading-tight">
                          {game.title}
                        </h3>
                        <p className="text-zinc-400 text-sm line-clamp-2">
                          {game.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {game.platforms.map((p) => (
                            <span key={p} className="bg-zinc-800 text-zinc-300 text-xs px-2 py-0.5 border border-zinc-700 font-mono">
                              {p}
                            </span>
                          ))}
                        </div>

                        <div className="pt-2">
                          <button className={`w-full py-2 font-p5-heading text-sm uppercase -skew-x-6 flex items-center justify-center gap-2 transition-all ${isSelected ? "bg-[#ff0033] text-white" : "bg-zinc-900 text-zinc-300 group-hover:bg-white group-hover:text-black"
                            }`}>
                            <FaPlay className="text-xs" /> INSPECT GAME SPECS
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* GAME INSPECTOR DISPLAY */}
              {selectedGame && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#121216] border-4 border-[#ff0033] p-6 sm:p-8 shadow-[12px_12px_0px_#000] relative mt-12"
                >
                  <div className="absolute -top-5 left-8 bg-[#ffe600] text-black font-p5-heading text-lg px-4 py-1 -skew-x-12 border-2 border-black font-black">
                    PERSONAL X STATS & ENGINE INSPECTOR
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                    {/* Left Details */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <span className="text-[#ff0033] font-p5-heading text-xl">{selectedGame.subtitle}</span>
                        <h3 className="text-4xl sm:text-5xl font-p5-heading uppercase text-white mt-1">
                          {selectedGame.title}
                        </h3>
                      </div>

                      <p className="text-zinc-300 text-base leading-relaxed bg-[#1a1a20] p-4 border-l-4 border-[#ff0033]">
                        {selectedGame.description}
                      </p>

                      <div className="space-y-3">
                        <h4 className="font-p5-heading text-xl text-[#ffe600] uppercase tracking-wide">
                          KEY ENGINE & GAMEPLAY HIGHLIGHTS:
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {selectedGame.features.map((feat, idx) => (
                            <div key={idx} className="bg-zinc-900 border border-zinc-800 p-3 flex items-start gap-2 text-sm text-zinc-200">
                              <FaCheckCircle className="text-[#ff0033] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 pt-4">
                        <button
                          onClick={() => handleNavClick("CARD")}
                          onMouseEnter={() => playClickSfx("hover")}
                          className="bg-[#ff0033] hover:bg-white hover:text-black text-white font-p5-heading text-lg px-6 py-2.5 -skew-x-12 shadow-[4px_4px_0px_#000] transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <FaFire /> REQUEST DEMO / COMMISION
                        </button>
                      </div>
                    </div>

                    {/* Right Stats Radar / Bar Chart */}
                    <div className="lg:col-span-5 bg-[#181820] border-2 border-zinc-700 p-6 space-y-4">
                      <div className="flex justify-between items-center border-b border-zinc-700 pb-2">
                        <span className="font-p5-heading text-xl text-[#ffe600]">SYSTEM STATS</span>
                        <span className="font-mono text-xs text-zinc-400">LVL 99 MAX</span>
                      </div>

                      {/* Stat Bars */}
                      {[
                        { name: "ST (ACTION & GRAPHICS)", val: selectedGame.stats.attack, color: "bg-[#ff0033]" },
                        { name: "MA (SYSTEMS & CODE)", val: selectedGame.stats.magic, color: "bg-[#00f0ff]" },
                        { name: "EN (STABILITY & FPS)", val: selectedGame.stats.defense, color: "bg-emerald-500" },
                        { name: "AG (LATENCY & SPEED)", val: selectedGame.stats.agility, color: "bg-[#ffe600]" },
                        { name: "LU (INNOVATION FACTOR)", val: selectedGame.stats.luck, color: "bg-purple-500" }
                      ].map((stat) => (
                        <div key={stat.name} className="space-y-1">
                          <div className="flex justify-between text-xs font-p5-heading tracking-wider">
                            <span className="text-zinc-300">{stat.name}</span>
                            <span className="text-white font-bold">{stat.val} / 100</span>
                          </div>
                          <div className="w-full bg-zinc-900 h-3 border border-zinc-700 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${stat.val}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className={`h-full ${stat.color}`}
                            />
                          </div>
                        </div>
                      ))}

                      <div className="pt-4 border-t border-zinc-800 text-center">
                        <span className="text-xs text-zinc-400 font-mono uppercase">STATUS: FULLY OPERATIONAL & OPTIMIZED</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* TAB 2: PHANTOM CREW */}
          {activeTab === "CREW" && (
            <motion.div
              key="CREW"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="border-b-2 border-zinc-800 pb-4">
                <span className="bg-[#ff0033] text-white font-p5-heading text-sm px-3 py-0.5 -skew-x-6">
                  DEVELOPER ROSTER
                </span>
                <h2 className="text-4xl sm:text-5xl font-p5-heading uppercase text-white mt-1">
                  THE PHANTOM THIEVES CREW
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {DEV_CREW.map((member, idx) => (
                  <div
                    key={member.alias}
                    onMouseEnter={() => playClickSfx("hover")}
                    onClick={() => playClickSfx("click")}
                    className="bg-[#14141a] border-4 border-zinc-800 hover:border-[#ff0033] p-6 shadow-[8px_8px_0px_#000] transition-all relative overflow-hidden group cursor-pointer"
                  >
                    <div className="absolute top-0 right-0 bg-[#ff0033] text-white font-p5-heading text-xs px-4 py-1 -skew-x-12">
                      LVL {member.level}
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-[#ff0033] text-white font-p5-heading text-3xl w-14 h-14 flex items-center justify-center -skew-x-12 shrink-0 border-2 border-black shadow-[3px_3px_0px_#000]">
                        0{idx + 1}
                      </div>

                      <div className="space-y-2 flex-1">
                        <div className="flex justify-between items-baseline">
                          <h3 className="text-3xl font-p5-heading uppercase text-[#ffe600]">
                            {member.alias}
                          </h3>
                          <span className="text-xs font-mono text-zinc-400">{member.realName}</span>
                        </div>

                        <div className="bg-zinc-900 border border-zinc-800 text-xs px-3 py-1 text-zinc-300 font-mono inline-block">
                          ROLE: {member.role}
                        </div>

                        <div className="text-sm text-zinc-300 space-y-1 pt-2">
                          <div><strong className="text-zinc-400">SPECIALTY:</strong> {member.specialty}</div>
                          <div><strong className="text-zinc-400">SIGNATURE PERSONA:</strong> <span className="text-[#ff0033] font-semibold">{member.persona}</span></div>
                        </div>

                        <p className="text-xs text-zinc-400 italic bg-[#1a1a22] p-3 border-l-2 border-[#ffe600] mt-3">
                          "{member.quote}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 3: ENGINE TECH */}
          {activeTab === "TECH" && (
            <motion.div
              key="TECH"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div className="border-b-2 border-zinc-800 pb-4">
                <span className="bg-[#ff0033] text-white font-p5-heading text-sm px-3 py-0.5 -skew-x-6">
                  SYSTEM ARCHITECTURE
                </span>
                <h2 className="text-4xl sm:text-5xl font-p5-heading uppercase text-white mt-1">
                  GAME ENGINE & FRONTEND TECH STACK
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "HIGH-PERFORMING FRONTEND",
                    desc: "React 19, TypeScript, and Vite powered micro-frontend architectures with low-latency state synchronization.",
                    icon: FaDesktop,
                    tags: ["React 19", "TypeScript", "Vite", "Tailwind 4"]
                  },
                  {
                    title: "REAL-TIME ANIMATION",
                    desc: "Custom Framer Motion and WebGL shaders delivering fluid 60-120 FPS comic style transitions.",
                    icon: FaBolt,
                    tags: ["Framer Motion", "GLSL Shaders", "Canvas 2D", "CSS Keyframes"]
                  },
                  {
                    title: "SOUND & INTERACTION",
                    desc: "Procedural Web Audio API sound synthesizer creating upbeat Acid-Jazz background music & retro arcade blips.",
                    icon: FaMagic,
                    tags: ["Web Audio API", "Acid Jazz BGM", "Synth SFX Engine"]
                  }
                ].map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={idx}
                      onMouseEnter={() => playClickSfx("hover")}
                      onClick={() => playClickSfx("click")}
                      className="bg-[#141418] border-4 border-zinc-800 hover:border-[#ff0033] p-6 shadow-[6px_6px_0px_#000] space-y-4 transition-all cursor-pointer"
                    >
                      <div className="w-12 h-12 bg-[#ff0033] text-white flex items-center justify-center text-2xl -skew-x-12 border-2 border-black">
                        <Icon />
                      </div>
                      <h3 className="text-2xl font-p5-heading text-white uppercase">{tech.title}</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed">{tech.desc}</p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {tech.tags.map((t) => (
                          <span key={t} className="bg-zinc-900 border border-zinc-700 text-xs px-2 py-1 text-[#ffe600] font-mono">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 4: CALLING CARD CONTACT FORM */}
          {activeTab === "CARD" && (
            <motion.div
              key="CARD"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              {/* Personal X Calling Card Header */}
              <div className="bg-[#ff0033] text-white p-8 border-4 border-black shadow-[12px_12px_0px_#000] transform -rotate-1 relative overflow-hidden">
                <div className="absolute top-2 right-4 text-black opacity-20 text-9xl font-p5-heading pointer-events-none">
                  PX
                </div>

                <div className="relative z-10 space-y-4">
                  <div className="inline-block bg-black text-[#ffe600] font-p5-marker text-sm px-4 py-1 -skew-x-12 uppercase tracking-widest">
                    OFFICIAL PHANTOM CALLING CARD
                  </div>

                  <h2 className="text-4xl sm:text-5xl font-p5-heading uppercase text-white tracking-wider">
                    SIR / MADAM CLIENT,
                  </h2>

                  <p className="font-p5-body text-lg sm:text-xl font-bold leading-relaxed text-zinc-100">
                    "You have been found guilty of relying on uninspired software and dull user interfaces. We shall force a change of heart by delivering an extraordinary game project crafted specifically for your brand!"
                  </p>

                  <div className="text-right font-p5-marker text-xl text-[#ffe600] pt-2">
                    — THE PHANTOM GAME DEV CREW
                  </div>
                </div>
              </div>

              {/* Form Input Container */}
              <div className="bg-[#121216] border-4 border-zinc-800 p-6 sm:p-8 shadow-[8px_8px_0px_#000]">
                {callingCardSent ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-16 h-16 bg-[#ff0033] text-white rounded-full flex items-center justify-center text-3xl mx-auto shadow-[4px_4px_0px_#ffe600]">
                      ✓
                    </div>
                    <h3 className="text-3xl font-p5-heading text-white uppercase">CALLING CARD DISPATCHED!</h3>
                    <p className="text-zinc-300 max-w-md mx-auto">
                      Your project inquiry has been received by Joker & the Phantom Crew. Expect a swift response in your inbox shortly!
                    </p>
                    <button
                      onClick={() => {
                        playClickSfx("click");
                        setCallingCardSent(false);
                      }}
                      onMouseEnter={() => playClickSfx("hover")}
                      className="bg-zinc-800 hover:bg-[#ff0033] text-white font-p5-heading text-base px-6 py-2 -skew-x-6 transition-all cursor-pointer"
                    >
                      SEND ANOTHER CARD
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSendCard} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-p5-heading tracking-widest text-[#ffe600]">YOUR NAME / ORGANISATION</label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onFocus={() => playClickSfx("hover")}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g. Ren Amamiya / Game Studio"
                          className="w-full bg-zinc-900 border-2 border-zinc-700 focus:border-[#ff0033] text-white px-4 py-3 outline-none font-medium transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-p5-heading tracking-widest text-[#ffe600]">CONTACT EMAIL ADDRESS</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onFocus={() => playClickSfx("hover")}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="e.g. joker@phantom-x-studio.com"
                          className="w-full bg-zinc-900 border-2 border-zinc-700 focus:border-[#ff0033] text-white px-4 py-3 outline-none font-medium transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs font-p5-heading tracking-widest text-[#ffe600]">PROJECT BRIEF / GAME COMMISSION DETAILS</label>
                      <textarea
                        required
                        rows={4}
                        value={callingCardText}
                        onFocus={() => playClickSfx("hover")}
                        onChange={(e) => setCallingCardText(e.target.value)}
                        placeholder="Tell us about the game genre, platform, vision, or custom web experience you wish to create..."
                        className="w-full bg-zinc-900 border-2 border-zinc-700 focus:border-[#ff0033] text-white px-4 py-3 outline-none font-medium transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      onMouseEnter={() => playClickSfx("hover")}
                      className="w-full bg-[#ff0033] hover:bg-white hover:text-black text-white font-p5-heading text-2xl py-4 -skew-x-12 shadow-[6px_6px_0px_#ffe600] transition-all flex items-center justify-center gap-3 uppercase font-bold cursor-pointer"
                    >
                      <FaEnvelope /> TRANSMIT CALLING CARD NOW!
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="mt-20 border-t-4 border-[#ff0033] bg-[#0a0a0c] py-8 text-center text-zinc-500 text-xs font-p5-heading tracking-widest relative z-10">
        <p className="text-zinc-400 mb-2">PHANTOM X GAME STUDIO — PERSONAL X STYLE CREATIVE DIRECTION</p>
        <p>CRAFTED WITH REACT 19, TAILWIND & HIGH TENSION PASSION BY CHRISTIAN MAXIMILLIAN</p>
      </footer>
    </div>
  );
}
