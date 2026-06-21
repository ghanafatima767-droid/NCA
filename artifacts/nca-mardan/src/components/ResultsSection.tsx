import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Users, Star, BookOpen, Award } from "lucide-react";

const stats = [
  { icon: Award, value: 95, suffix: "%", label: "Success Rate", color: "from-blue-500 to-blue-700", glow: "shadow-blue-500/30" },
  { icon: Users, value: 500, suffix: "+", label: "Students Enrolled", color: "from-indigo-500 to-indigo-700", glow: "shadow-indigo-500/30" },
  { icon: Trophy, value: 50, suffix: "+", label: "High Achievers", color: "from-cyan-500 to-cyan-700", glow: "shadow-cyan-500/30" },
  { icon: BookOpen, value: 1000, suffix: "+", label: "Academic Sessions", color: "from-emerald-500 to-emerald-700", glow: "shadow-emerald-500/30" },
  { icon: Star, value: 100, suffix: "+", label: "Admission Successes", color: "from-violet-500 to-violet-700", glow: "shadow-violet-500/30" },
];

function CountUp({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, target]);

  return (
    <span className="font-heading font-extrabold text-4xl md:text-5xl text-white">
      {count}{suffix}
    </span>
  );
}

export default function ResultsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="results" className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(37,99,235,0.15)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span className="text-white/80 text-sm font-subheading font-semibold">Results & Achievements</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
            Numbers That{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">Speak Volumes</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-body">
            Our track record of consistent academic excellence speaks for itself.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative group bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${stat.glow}`}
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} mb-5 mx-auto shadow-lg group-hover:scale-110 transition-transform`}>
                <stat.icon size={26} className="text-white" />
              </div>

              <div className="mb-2">
                <CountUp target={stat.value} suffix={stat.suffix} active={isInView} />
              </div>
              <p className="text-white/60 font-subheading text-sm">{stat.label}</p>

              {/* Glow ring */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
