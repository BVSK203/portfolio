import { motion } from "framer-motion";
import { MapPin, Code2, Cpu, GitBranch, Layers } from "lucide-react";
import { SiPython, SiReact, SiLaravel, SiMongodb, SiDocker, SiFlask } from "react-icons/si";
import { TbVectorBezier2 } from "react-icons/tb";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: "2+",        label: "Internships",   icon: Layers,    color: "#6366f1" },
  { value: "4+",        label: "Projects Built", icon: Code2,     color: "#a855f7" },
  { value: "20GB+",     label: "Docs Indexed",   icon: Cpu,       color: "#ec4899" },
  { value: "3+",        label: "Tech Stacks",    icon: GitBranch, color: "#38BDF8" },
];

const techStack = [
  { Icon: SiPython,         label: "Python",   color: "#4B96E6" },
  { Icon: SiFlask,          label: "Flask",    color: "#a0a0a0" },
  { Icon: SiReact,          label: "React",    color: "#38BDF8" },
  { Icon: SiLaravel,        label: "Laravel",  color: "#FF2D20" },
  { Icon: SiMongodb,        label: "MongoDB",  color: "#47A248" },
  { Icon: SiDocker,         label: "Docker",   color: "#2496ED" },
  { Icon: TbVectorBezier2,  label: "Qdrant",   color: "#a78bfa" },
];

const highlights = [
  "Full Stack Development",
  "Backend Engineering",
  "AI-powered Applications",
  "REST API Development",
  "RAG Systems",
  "Vector Databases",
];

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/3 w-80 h-80 bg-indigo-600/6 rounded-full blur-3xl" />
        <div className="absolute right-0 bottom-1/3 w-80 h-80 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          tag="About Me"
          title="Who I Am"
          subtitle="A passionate developer focused on building impactful software."
        />

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* ── LEFT: Text + highlights ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Bio card */}
            <div className="rounded-2xl overflow-hidden bg-[#0d0d14] border border-white/10">
              {/* Card header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-white/25 text-xs font-mono ml-2">about.md</span>
              </div>

              {/* Bio text */}
              <div className="p-5 space-y-4">
                <p className="text-white/55 text-sm leading-relaxed">
                  <span className="text-indigo-400 font-semibold">Hey there! </span>
                  I'm Sivakumar — a Computer Science graduate passionate about technology, coding, and building useful products.
                </p>
                <p className="text-white/45 text-sm leading-relaxed">
                  I enjoy developing APIs, building features that solve real-world problems, and turning ideas into working software. I have experience across
                  {" "}<span className="text-white/70 font-medium">Full Stack Development</span>,{" "}
                  <span className="text-white/70 font-medium">Backend Engineering</span>, and{" "}
                  <span className="text-white/70 font-medium">AI-powered applications</span>.
                </p>
                <p className="text-white/40 text-sm leading-relaxed">
                  My interests include Generative AI, RAG systems, vector databases, and chatbot development. I enjoy collaborating with teams and building products that create real value.
                </p>
              </div>

              {/* Location strip */}
              <div className="flex items-center gap-2 px-5 py-3 border-t border-white/6 bg-white/2">
                <MapPin size={12} className="text-indigo-400" />
                <span className="text-white/35 text-xs">Bengaluru, India</span>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for hire
                </span>
              </div>
            </div>

            {/* Highlight tags */}
            <div>
              <p className="text-white/25 text-[10px] uppercase tracking-widest font-medium mb-3">Expertise in</p>
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <span key={h} className="px-3 py-1.5 bg-indigo-500/8 border border-indigo-500/20 text-indigo-300/80 text-xs rounded-lg font-medium">
                    {h}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-xl font-semibold transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25"
              >
                Get in Touch
              </button>
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="px-5 py-2.5 bg-white/4 border border-white/10 hover:bg-white/8 text-white/65 hover:text-white text-sm rounded-xl font-semibold transition-all hover:-translate-y-0.5"
              >
                View Work
              </button>
            </div>
          </motion.div>

          {/* ── RIGHT: Stats + tech stack ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="space-y-4"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.12 * i }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="relative rounded-2xl overflow-hidden bg-[#0d0d14] border border-white/10 hover:border-white/18 p-5 transition-all duration-300 group"
                >
                  {/* Glow */}
                  <div
                    className="absolute top-0 left-0 w-16 h-16 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"
                    style={{ background: `${stat.color}30` }}
                  />
                  {/* Top accent */}
                  <div className="h-0.5 w-8 rounded-full mb-4" style={{ background: stat.color }} />

                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}35` }}
                  >
                    <stat.icon size={16} style={{ color: stat.color }} />
                  </div>

                  <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                  <div className="text-white/35 text-xs font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Tech stack card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="rounded-2xl bg-[#0d0d14] border border-white/10 overflow-hidden"
            >
              <div className="px-5 py-3 border-b border-white/6 flex items-center justify-between">
                <span className="text-white/30 text-[10px] uppercase tracking-widest font-medium">Core Stack</span>
                <span className="text-white/20 text-[10px] font-mono">{techStack.length} technologies</span>
              </div>
              <div className="p-4 grid grid-cols-4 gap-2">
                {techStack.map(({ Icon, label, color }) => (
                  <motion.div
                    key={label}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl bg-white/4 border border-white/8 hover:border-white/15 transition-all duration-150 cursor-default group/tech"
                  >
                    <Icon size={18} style={{ color }} className="opacity-75 group-hover/tech:opacity-100 transition-opacity" />
                    <span className="text-white/35 group-hover/tech:text-white/60 text-[9px] font-medium text-center leading-tight transition-colors">
                      {label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Education mini-card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.65 }}
              className="rounded-2xl bg-[#0d0d14] border border-white/10 p-4 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/25 flex items-center justify-center shrink-0 text-lg">
                🎓
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white/65 text-xs font-semibold truncate">B.Tech — Computer Science & Engineering</p>
                <p className="text-white/30 text-[10px] mt-0.5">Siddartha Institutions, Tirupati · CGPA 7.4</p>
              </div>
              <span className="text-indigo-400 text-[10px] font-bold px-2 py-1 bg-indigo-500/10 border border-indigo-500/25 rounded-lg shrink-0">
                2025
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
