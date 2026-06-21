import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Target, User, CheckSquare, Compass, Star } from "lucide-react";

const highlights = [
  { icon: BookOpen, label: "Experienced Teachers" },
  { icon: Target, label: "Exam-Oriented Preparation" },
  { icon: User, label: "Individual Student Attention" },
  { icon: CheckSquare, label: "Weekly Assessments" },
  { icon: Compass, label: "Career Guidance" },
  { icon: Star, label: "Academic Excellence" },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-white dark:bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,99,235,0.05)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/40 mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-blue-600 dark:text-blue-400 text-sm font-subheading font-semibold">About NCA Mardan</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
              Committed to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Academic Excellence
              </span>
            </h2>

            <p className="text-lg text-slate-600 dark:text-slate-300 font-body leading-relaxed mb-8">
              National Coaching Academy is committed to academic excellence through experienced faculty, structured learning, regular assessments, and student-focused teaching methods. Our mission is to unlock every student's full potential and guide them toward a brighter future.
            </p>

            <p className="text-slate-500 dark:text-slate-400 font-body leading-relaxed mb-10">
              Located at Korugh Choke, Mill Bypass Road, Mardan, NCA has become a trusted name in quality education, with hundreds of students achieving top results in board exams and entry tests every year.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:border-blue-200 dark:hover:border-blue-700/50 transition-colors group"
                >
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon size={16} className="text-white" />
                  </div>
                  <span className="text-sm font-subheading font-semibold text-slate-700 dark:text-slate-200">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              {/* Main card */}
              <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-[#0F172A] p-10 rounded-3xl relative overflow-hidden min-h-[450px] flex flex-col justify-between">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(6,182,212,0.2)_0%,_transparent_70%)]" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mb-6">
                    <BookOpen size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-heading font-extrabold text-white mb-3">National Coaching Academy</h3>
                  <p className="text-white/70 font-body text-sm leading-relaxed">
                    Your trusted partner in academic success since inception.
                  </p>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4 mt-8">
                  {[
                    { value: "500+", label: "Students" },
                    { value: "95%", label: "Success Rate" },
                    { value: "10+", label: "Programs" },
                    { value: "Expert", label: "Faculty" },
                  ].map((item) => (
                    <div key={item.label} className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
                      <div className="text-2xl font-heading font-extrabold text-white">{item.value}</div>
                      <div className="text-xs text-white/60 font-subheading mt-1">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-4 border border-slate-100 dark:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                    <Star size={18} className="text-white fill-white" />
                  </div>
                  <div>
                    <div className="text-sm font-heading font-bold text-slate-900 dark:text-white">Top Ranked</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Academy in Mardan</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
