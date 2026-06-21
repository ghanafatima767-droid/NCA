import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MessageSquare, ClipboardList, BookOpen, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { num: 1, icon: Phone, title: "Contact NCA", desc: "Reach out via phone or visit our campus at Korugh Choke, Mill Bypass Road, Mardan.", color: "from-blue-500 to-blue-700" },
  { num: 2, icon: MessageSquare, title: "Academic Counseling", desc: "Meet with our academic advisors to discuss your goals, strengths, and ideal program.", color: "from-indigo-500 to-indigo-700" },
  { num: 3, icon: ClipboardList, title: "Admission Registration", desc: "Complete your enrollment with minimal documentation and affordable fees.", color: "from-violet-500 to-violet-700" },
  { num: 4, icon: BookOpen, title: "Join Classes", desc: "Begin your journey with expert faculty, structured curriculum, and weekly assessments.", color: "from-cyan-500 to-cyan-700" },
  { num: 5, icon: Trophy, title: "Achieve Success", desc: "Excel in your board exams, entry tests, and achieve the career of your dreams.", color: "from-emerald-500 to-emerald-700" },
];

export default function AdmissionTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="admission" className="py-24 bg-slate-50 dark:bg-[#060e1f] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(37,99,235,0.08)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-blue-600 dark:text-blue-400 text-sm font-subheading font-semibold">Admission Process</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            Your Path to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Success</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-body">
            Joining NCA is simple. Follow these five steps and start your journey today.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connector line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-white/10 -translate-x-1/2 hidden sm:block" />
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-emerald-500 -translate-x-1/2 origin-top hidden sm:block"
            />

            <div className="space-y-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className={`flex items-start gap-6 sm:gap-8 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"} flex-row`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${i % 2 === 0 ? "sm:text-right" : "sm:text-left"} text-left`}>
                    <div className={`bg-white dark:bg-white/5 border border-slate-100 dark:border-white/10 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${i % 2 !== 0 ? "sm:ml-0" : ""}`}>
                      <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "sm:flex-row-reverse" : "flex-row"} flex-row`}>
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}>
                          <step.icon size={18} className="text-white" />
                        </div>
                        <h3 className="font-heading font-bold text-slate-900 dark:text-white text-lg">{step.title}</h3>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-body leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Step number bubble */}
                  <div className="flex-shrink-0 relative z-10 hidden sm:flex">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-xl`}>
                      <span className="text-white font-heading font-extrabold text-xl">{step.num}</span>
                    </div>
                  </div>

                  {/* Empty spacer for alternating layout */}
                  <div className="flex-1 hidden sm:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 1 }}
          className="text-center mt-16"
        >
          <Button
            size="lg"
            data-testid="button-start-admission"
            className="font-heading font-bold text-base px-10 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-2xl shadow-blue-500/30 rounded-xl border-0 hover:-translate-y-1 transition-all duration-300"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Start Admission Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
