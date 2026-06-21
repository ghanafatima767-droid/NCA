import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Microscope, Calculator, Monitor, TrendingUp, TestTube, Zap, Globe, PenTool, FileText, Layers } from "lucide-react";

const programs = [
  { icon: BookOpen, title: "Matric Classes", desc: "Comprehensive preparation for board examinations", color: "from-blue-500 to-blue-700", accent: "#2563EB" },
  { icon: Microscope, title: "FSc Pre-Medical", desc: "Biology, Chemistry & Physics for medical aspirants", color: "from-emerald-500 to-emerald-700", accent: "#10B981" },
  { icon: Calculator, title: "FSc Pre-Engineering", desc: "Mathematics, Physics & Chemistry for engineers", color: "from-indigo-500 to-indigo-700", accent: "#4F46E5" },
  { icon: Monitor, title: "ICS", desc: "Computer Science with mathematics & statistics", color: "from-violet-500 to-violet-700", accent: "#7C3AED" },
  { icon: TrendingUp, title: "ICOM", desc: "Commerce studies for business-minded students", color: "from-orange-500 to-orange-700", accent: "#F97316" },
  { icon: Layers, title: "Intermediate Programs", desc: "All intermediate programs with expert guidance", color: "from-teal-500 to-teal-700", accent: "#14B8A6" },
  { icon: TestTube, title: "Entry Test Preparation", desc: "MDCAT, ECAT & university entry test coaching", color: "from-rose-500 to-rose-700", accent: "#F43F5E" },
  { icon: Zap, title: "Physics Special Sessions", desc: "Advanced physics sessions by Prof. Zahir Shah", color: "from-yellow-500 to-yellow-700", accent: "#EAB308" },
  { icon: Calculator, title: "Mathematics Excellence", desc: "Deep-dive into calculus, algebra & statistics", color: "from-sky-500 to-sky-700", accent: "#0EA5E9" },
  { icon: Globe, title: "Spoken English Classes", desc: "Communication skills & English proficiency", color: "from-pink-500 to-pink-700", accent: "#EC4899" },
  { icon: PenTool, title: "Academic Coaching", desc: "Personalized coaching for all academic needs", color: "from-cyan-500 to-cyan-700", accent: "#06B6D4" },
];

export default function ProgramsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="programs" className="py-24 bg-slate-50 dark:bg-[#060e1f] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(79,70,229,0.08)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-indigo-600 dark:text-indigo-400 text-sm font-subheading font-semibold">Our Programs</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            Programs Built for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Excellence</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-body">
            Tailored academic programs designed by subject specialists to help students achieve their highest potential.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative bg-white dark:bg-white/5 rounded-2xl p-6 border border-slate-100 dark:border-white/10 hover:border-transparent hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 cursor-default overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                style={{ background: `radial-gradient(ellipse at top left, ${program.accent}15 0%, transparent 70%)` }}
              />

              {/* Gradient bottom bar */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${program.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 rounded-b-2xl`} />

              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${program.color} mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <program.icon size={22} className="text-white" />
              </div>

              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {program.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-body leading-relaxed">
                {program.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
