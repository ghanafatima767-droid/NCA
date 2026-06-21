import { useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { X, ZoomIn } from "lucide-react";

const categories = ["All", "Classrooms", "Faculty Sessions", "Student Activities", "Academic Events", "Achievements"];

const galleryItems = [
  { id: 1, category: "Classrooms", label: "Modern Classroom Setup", gradient: "from-blue-600 to-indigo-800", span: "col-span-2" },
  { id: 2, category: "Faculty Sessions", label: "Physics Special Session", gradient: "from-indigo-600 to-violet-800", span: "" },
  { id: 3, category: "Student Activities", label: "Study Group Session", gradient: "from-cyan-600 to-blue-800", span: "" },
  { id: 4, category: "Academic Events", label: "Prize Distribution 2023", gradient: "from-emerald-600 to-teal-800", span: "" },
  { id: 5, category: "Achievements", label: "MDCAT Top Scorers", gradient: "from-violet-600 to-purple-800", span: "" },
  { id: 6, category: "Classrooms", label: "Lab Session", gradient: "from-sky-600 to-cyan-800", span: "" },
  { id: 7, category: "Faculty Sessions", label: "Mathematics Workshop", gradient: "from-rose-600 to-pink-800", span: "col-span-2" },
  { id: 8, category: "Student Activities", label: "Exam Prep Day", gradient: "from-orange-600 to-amber-800", span: "" },
];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = galleryItems.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const lightboxItem = galleryItems.find((i) => i.id === lightbox);

  return (
    <section id="gallery" className="py-24 bg-white dark:bg-[#0a1628] relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800/40 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-emerald-600 dark:text-emerald-400 text-sm font-subheading font-semibold">Gallery</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            Life at{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">NCA Mardan</span>
          </h2>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`button-gallery-cat-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-subheading font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`relative group cursor-pointer rounded-2xl overflow-hidden ${item.span}`}
                onClick={() => setLightbox(item.id)}
                data-testid={`card-gallery-${item.id}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`} />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                    <ZoomIn size={22} className="text-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-sm font-subheading font-semibold">{item.label}</p>
                  <p className="text-white/60 text-xs font-body">{item.category}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className={`relative w-full max-w-2xl aspect-video bg-gradient-to-br ${lightboxItem.gradient} rounded-3xl overflow-hidden`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-xl font-heading font-bold">{lightboxItem.label}</p>
                <p className="text-white/60 text-sm font-body">{lightboxItem.category}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/30 transition-colors"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
