import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Ali",
    program: "FSc Pre-Medical",
    rating: 5,
    text: "The academy provides a conducive environment for learning, with dedicated faculty members who go above and beyond to ensure student success. I cleared my MDCAT with an excellent score thanks to NCA.",
    result: "Cleared MDCAT 2023",
  },
  {
    name: "Fatima Noor",
    program: "FSc Pre-Engineering",
    rating: 5,
    text: "Prof. Zahir Shah's physics classes were a turning point in my preparation. His teaching style made the most complex concepts seem easy. I could not have achieved my ECAT rank without NCA.",
    result: "Secured Engineering Admission",
  },
  {
    name: "Usman Tariq",
    program: "Matric Classes",
    rating: 5,
    text: "NCA's structured weekly tests and personal attention from teachers helped me score A1 grades in all subjects. The teachers genuinely care about every student's progress.",
    result: "A1 in All Subjects",
  },
  {
    name: "Sara Bibi",
    program: "ICS",
    rating: 5,
    text: "The environment at NCA is incredibly motivating. My teachers always pushed me to do better, and the regular assessments kept me on track throughout the year.",
    result: "Top of Class 2024",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-slate-50 dark:bg-[#060e1f] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(79,70,229,0.08)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span className="text-indigo-600 dark:text-indigo-400 text-sm font-subheading font-semibold">Student Reviews</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            What Our Students{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Say</span>
          </h2>

          {/* Stars */}
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-2 text-slate-600 dark:text-slate-400 text-sm font-body">5.0 Average Rating</span>
          </div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="bg-white dark:bg-white/5 rounded-3xl p-8 md:p-12 border border-slate-100 dark:border-white/10 shadow-xl relative"
            >
              <Quote className="absolute top-6 right-8 text-slate-100 dark:text-white/10" size={80} />

              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-lg md:text-xl text-slate-700 dark:text-slate-200 font-body leading-relaxed mb-8 relative z-10">
                "{testimonials[current].text}"
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-heading font-extrabold text-lg">
                    {testimonials[current].name[0]}
                  </div>
                  <div>
                    <div className="font-heading font-bold text-slate-900 dark:text-white">{testimonials[current].name}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-body">{testimonials[current].program}</div>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-700/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs font-subheading font-semibold text-emerald-600 dark:text-emerald-400">
                    {testimonials[current].result}
                  </span>
                </div>
              </div>

              {/* Prof mention */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-white/10">
                <p className="text-sm text-slate-500 dark:text-slate-400 font-body italic">
                  "Professor Zahir Shah – Physics Specialist at NCA Mardan"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              data-testid="button-testimonial-prev"
              className="w-10 h-10 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 flex items-center justify-center text-slate-600 dark:text-white hover:bg-blue-50 dark:hover:bg-white/20 transition-colors shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  data-testid={`button-testimonial-dot-${i}`}
                  className={`rounded-full transition-all duration-300 ${i === current ? "w-6 h-2 bg-blue-600" : "w-2 h-2 bg-slate-300 dark:bg-white/20"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              data-testid="button-testimonial-next"
              className="w-10 h-10 rounded-full bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 flex items-center justify-center text-slate-600 dark:text-white hover:bg-blue-50 dark:hover:bg-white/20 transition-colors shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
