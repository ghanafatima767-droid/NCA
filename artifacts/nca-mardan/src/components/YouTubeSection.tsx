import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Play, Youtube } from "lucide-react";
import { FaYoutube } from "react-icons/fa";

const videos = [
  { id: 1, title: "Physics Lecture: Mechanics & Motion", category: "Lectures", views: "2.3K views", thumb: "from-blue-600 to-indigo-800", duration: "45:20" },
  { id: 2, title: "MDCAT Top Scorer — Student Story", category: "Student Stories", views: "4.1K views", thumb: "from-emerald-600 to-teal-800", duration: "12:05" },
  { id: 3, title: "5 Tips to Ace Your Board Exams", category: "Educational Tips", views: "6.8K views", thumb: "from-violet-600 to-purple-800", duration: "18:30" },
  { id: 4, title: "NCA Mardan — Academy Highlights 2024", category: "Academy Highlights", views: "3.5K views", thumb: "from-cyan-600 to-sky-800", duration: "08:45" },
];

const categoryColors: Record<string, string> = {
  Lectures: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
  "Student Stories": "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
  "Educational Tips": "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400",
  "Academy Highlights": "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400",
};

export default function YouTubeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="youtube" className="py-24 bg-white dark:bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(239,68,68,0.04)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/40 mb-6">
            <FaYoutube className="text-red-500" size={16} />
            <span className="text-red-600 dark:text-red-400 text-sm font-subheading font-semibold">YouTube Channel</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 dark:text-white mb-4">
            Watch Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600">Success Stories</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-body">
            Free lectures, student stories, and academy highlights on our YouTube channel.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-testid={`card-video-${video.id}`}
              className="group cursor-pointer"
            >
              {/* Thumbnail */}
              <div className={`relative rounded-2xl overflow-hidden mb-4 aspect-video bg-gradient-to-br ${video.thumb}`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                    <Play size={24} className="text-white fill-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm rounded-md px-2 py-0.5 text-white text-xs font-body">
                  {video.duration}
                </div>
              </div>

              {/* Info */}
              <div>
                <span className={`inline-block text-xs font-subheading font-semibold px-3 py-1 rounded-full mb-2 ${categoryColors[video.category]}`}>
                  {video.category}
                </span>
                <h3 className="font-heading font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-body">{video.views}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-youtube-channel"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-heading font-bold text-base transition-all duration-300 hover:-translate-y-1 shadow-xl shadow-red-500/30"
          >
            <Youtube size={20} />
            Subscribe to Our Channel
          </a>
        </motion.div>
      </div>
    </section>
  );
}
