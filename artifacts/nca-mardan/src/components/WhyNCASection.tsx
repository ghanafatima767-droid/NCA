import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Focus, Lightbulb, ClipboardCheck, BarChart2, Banknote, Heart, Compass, LifeBuoy } from "lucide-react";

const features = [
  { icon: GraduationCap, title: "Qualified Faculty", desc: "Board-certified teachers with deep subject mastery and years of teaching experience.", color: "from-blue-500 to-blue-700" },
  { icon: Focus, title: "Personal Attention", desc: "Small batch sizes ensure every student receives individualized focus and guidance.", color: "from-indigo-500 to-indigo-700" },
  { icon: Lightbulb, title: "Modern Teaching Methods", desc: "Interactive lectures, visual aids, and technology-enhanced classroom learning.", color: "from-cyan-500 to-cyan-700" },
  { icon: ClipboardCheck, title: "Weekly Tests", desc: "Regular assessments to track progress, identify gaps, and reinforce learning.", color: "from-emerald-500 to-emerald-700" },
  { icon: BarChart2, title: "Performance Tracking", desc: "Detailed progress reports shared with students and parents regularly.", color: "from-violet-500 to-violet-700" },
  { icon: Banknote, title: "Affordable Education", desc: "World-class coaching at fees accessible to families across all backgrounds.", color: "from-orange-500 to-orange-700" },
  { icon: Heart, title: "Motivational Environment", desc: "A positive, encouraging atmosphere that inspires students to achieve more.", color: "from-rose-500 to-rose-700" },
  { icon: Compass, title: "Career Counseling", desc: "Expert guidance on career paths, university selections, and professional futures.", color: "from-teal-500 to-teal-700" },
  { icon: LifeBuoy, title: "Student Support", desc: "Dedicated support system for academic and motivational challenges.", color: "from-sky-500 to-sky-700" },
];

export default function WhyNCASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="whynca" className="py-24 bg-white dark:bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(37,99,235,0.05)_0%,_transparent_70%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-blue-600 dark:text-blue-400 text-sm font-subheading font-semibold">Why Choose NCA</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            The NCA{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Difference</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-body">
            What sets National Coaching Academy apart from every other institution in Mardan.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-testid={`card-feature-${i}`}
              className="group bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-2 hover:border-blue-200 dark:hover:border-blue-700/50 transition-all duration-300 cursor-default relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-bl-full" />

              <div className={`inline-flex items-center justify-center w-13 h-13 w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={22} className="text-white" />
              </div>

              <h3 className="font-heading font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-body leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
