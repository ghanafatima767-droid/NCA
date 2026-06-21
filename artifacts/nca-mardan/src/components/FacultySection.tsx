import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Award, Users, BookOpen } from "lucide-react";

const faculty = [
  { initials: "ZS", name: "Prof. Zahir Shah", subject: "Physics Specialist", experience: "10+ Years", color: "from-blue-500 to-indigo-600" },
  { initials: "AK", name: "Prof. Asif Khan", subject: "Mathematics Expert", experience: "8+ Years", color: "from-emerald-500 to-teal-600" },
  { initials: "SM", name: "Dr. Sobia Mian", subject: "Biology & Chemistry", experience: "12+ Years", color: "from-violet-500 to-purple-600" },
  { initials: "RH", name: "Prof. Raza Hussain", subject: "English Language", experience: "9+ Years", color: "from-orange-500 to-rose-600" },
];

const features = [
  { icon: Award, label: "Qualified Teachers", desc: "HEC recognized & board-certified" },
  { icon: Star, label: "Subject Specialists", desc: "Deep domain expertise per subject" },
  { icon: Users, label: "Experienced Mentors", desc: "Dedicated to student growth" },
  { icon: BookOpen, label: "Interactive Learning", desc: "Modern pedagogy & methods" },
];

export default function FacultySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faculty" className="py-24 bg-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(79,70,229,0.2)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(6,182,212,0.1)_0%,_transparent_60%)]" />

      <div className="container mx-auto px-4 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-white/80 text-sm font-subheading font-semibold">Our Faculty</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
            Expert Faculty Dedicated to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Student Success</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto font-body">
            Our teachers are not just educators — they are mentors committed to seeing every student thrive.
          </p>
        </motion.div>

        {/* Faculty Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {faculty.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Avatar */}
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-4 text-white text-2xl font-heading font-extrabold shadow-lg group-hover:scale-110 transition-transform`}>
                {member.initials}
              </div>
              <h3 className="font-heading font-bold text-white mb-1">{member.name}</h3>
              <p className="text-sm text-cyan-400 font-subheading font-semibold mb-2">{member.subject}</p>
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-white/60 text-xs font-body">
                <Star size={10} className="fill-yellow-400 text-yellow-400" />
                {member.experience} Experience
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature badges */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <f.icon size={18} className="text-white" />
              </div>
              <div>
                <div className="text-sm font-heading font-bold text-white">{f.label}</div>
                <div className="text-xs text-white/50 font-body">{f.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
