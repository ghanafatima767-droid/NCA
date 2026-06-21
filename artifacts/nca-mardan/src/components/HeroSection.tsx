import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Play, ChevronDown, Users, Award, Trophy, BookMarked } from "lucide-react";

const particles = [
  { id: 1, icon: "∑", x: "10%", y: "20%", size: "text-4xl", delay: 0, color: "text-blue-300/40" },
  { id: 2, icon: "∫", x: "85%", y: "15%", size: "text-5xl", delay: 1.2, color: "text-cyan-300/40" },
  { id: 3, icon: "π", x: "75%", y: "60%", size: "text-3xl", delay: 0.5, color: "text-indigo-300/40" },
  { id: 4, icon: "ΔE", x: "20%", y: "70%", size: "text-2xl", delay: 2, color: "text-blue-200/40" },
  { id: 5, icon: "α", x: "60%", y: "25%", size: "text-3xl", delay: 1.5, color: "text-cyan-200/40" },
  { id: 6, icon: "β", x: "40%", y: "80%", size: "text-2xl", delay: 0.8, color: "text-indigo-200/40" },
  { id: 7, icon: "λ", x: "90%", y: "40%", size: "text-4xl", delay: 2.5, color: "text-blue-300/30" },
  { id: 8, icon: "∞", x: "5%", y: "50%", size: "text-5xl", delay: 1, color: "text-cyan-300/30" },
  { id: 9, icon: "θ", x: "50%", y: "10%", size: "text-3xl", delay: 1.8, color: "text-indigo-300/30" },
  { id: 10, icon: "Ω", x: "30%", y: "40%", size: "text-2xl", delay: 3, color: "text-blue-200/30" },
];

const stats = [
  { icon: Users, value: "500+", label: "Students Trained", color: "from-blue-500 to-blue-600" },
  { icon: Award, value: "95%", label: "Success Rate", color: "from-indigo-500 to-indigo-600" },
  { icon: Trophy, value: "50+", label: "Top Achievers", color: "from-cyan-500 to-cyan-600" },
  { icon: BookMarked, value: "1000+", label: "Classes Conducted", color: "from-emerald-500 to-emerald-600" },
];

const words = ["Excellence", "Success", "Brilliance", "Tomorrow"];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const word = words[wordIndex];
    if (isTyping) {
      if (displayText.length < word.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(word.slice(0, displayText.length + 1));
        }, 80);
      } else {
        timeoutRef.current = setTimeout(() => setIsTyping(false), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 50);
      } else {
        setWordIndex((prev) => (prev + 1) % words.length);
        setIsTyping(true);
      }
    }
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayText, isTyping, wordIndex]);

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0F172A]">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1e2d5a] to-[#0c1a4d] animate-gradient-x" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.3)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.2)_0%,_transparent_60%)]" />

      {/* Floating math/edu particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className={`absolute font-bold select-none pointer-events-none animate-float ${p.size} ${p.color}`}
          style={{
            left: p.x,
            top: p.y,
            animationDelay: `${p.delay}s`,
            animationDuration: `${5 + p.delay}s`,
          }}
        >
          {p.icon}
        </div>
      ))}

      {/* Floating icons */}
      <motion.div
        className="absolute top-[15%] left-[15%] opacity-20"
        animate={{ y: [0, -25, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <GraduationCap size={56} className="text-blue-300" />
      </motion.div>
      <motion.div
        className="absolute top-[25%] right-[12%] opacity-20"
        animate={{ y: [0, -18, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <BookOpen size={48} className="text-cyan-300" />
      </motion.div>
      <motion.div
        className="absolute bottom-[30%] left-[8%] opacity-15"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <GraduationCap size={40} className="text-indigo-300" />
      </motion.div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-28 pb-16">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/80 text-sm font-medium font-subheading">Admissions Open 2024 — Mardan's Premier Academy</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-tight mb-4"
          >
            Shape Your Future
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold leading-tight mb-8"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400">
              With {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-white/70 font-body max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Providing quality coaching, expert guidance, and proven academic success
            for students aiming higher. Korugh Choke, Mill Bypass Road, Mardan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button
              size="lg"
              data-testid="button-apply-admission"
              className="font-heading font-bold text-base px-8 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 hover:-translate-y-1 rounded-xl border-0"
              onClick={() => document.querySelector("#admission")?.scrollIntoView({ behavior: "smooth" })}
            >
              Apply For Admission
            </Button>
            <Button
              size="lg"
              variant="outline"
              data-testid="button-explore-programs"
              className="font-heading font-bold text-base px-8 py-6 border-white/30 text-white hover:bg-white/10 hover:border-white/50 rounded-xl transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
              onClick={() => document.querySelector("#programs")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Programs
            </Button>
            <Button
              size="lg"
              variant="ghost"
              data-testid="button-success-stories"
              className="font-heading font-bold text-base px-8 py-6 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 gap-2"
              onClick={() => document.querySelector("#youtube")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Play size={18} className="fill-cyan-400 text-cyan-400" />
              Watch Success Stories
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                className="relative group"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} mb-3 mx-auto shadow-lg`}>
                    <stat.icon size={22} className="text-white" />
                  </div>
                  <div className="text-2xl md:text-3xl font-heading font-extrabold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-white/60 font-subheading">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 cursor-pointer"
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
