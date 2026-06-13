import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  SiPython, SiFlask, SiMongodb, SiDocker,
  SiReact, SiLaravel, SiMysql, SiNodedotjs, SiOpencv,
} from "react-icons/si";
import { TbVectorBezier2 } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

/* ─── per-project tech icon rows ─── */
const techIconMap = {
  "Medical RAG Chatbot": [
    { Icon: SiPython, label: "Python", color: "#3B82F6" },
    { Icon: SiFlask, label: "Flask", color: "#a0a0a0" },
    { Icon: SiMongodb, label: "MongoDB", color: "#4ADE80" },
    { Icon: SiDocker, label: "Docker", color: "#38BDF8" },
    { Icon: TbVectorBezier2, label: "Qdrant", color: "#a78bfa" },
  ],
  "School Management System": [
    { Icon: SiLaravel, label: "Laravel", color: "#F87171" },
    { Icon: SiMysql, label: "MySQL", color: "#38BDF8" },
  ],
  "QR-Based Pizza Ordering System": [
    { Icon: SiReact, label: "React", color: "#38BDF8" },
    { Icon: SiNodedotjs, label: "Node.js", color: "#4ADE80" },
  ],
  "Face Detection Attendance System": [
    { Icon: SiPython, label: "Python", color: "#3B82F6" },
    { Icon: SiOpencv, label: "OpenCV", color: "#4ADE80" },
    { Icon: SiFlask, label: "Flask", color: "#a0a0a0" },
    { Icon: SiReact, label: "React", color: "#38BDF8" },
  ],
};

/* ─── RAG Pipeline visual ─── */
function RAGVisual() {
  const nodes = ["Docs", "Chunks", "Vectors", "Qdrant", "LLM"];
  return (
    <div className="flex items-center justify-center gap-1 w-full px-4">
      {nodes.map((n, i) => (
        <div key={n} className="flex items-center gap-1">
          <div className="flex flex-col items-center gap-1">
            <div className="px-2.5 py-1 rounded-lg bg-white/8 border border-white/12 text-[10px] text-white/60 font-mono whitespace-nowrap">
              {n}
            </div>
          </div>
          {i < nodes.length - 1 && (
            <div className="flex items-center gap-0.5 mx-0.5">
              <div className="w-3 h-px bg-indigo-400/40" />
              <div className="w-1 h-1 rounded-full bg-indigo-400/60" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── School / Dashboard visual ─── */
function SchoolVisual() {
  const rows = [
    { name: "Attendance", pct: 78, color: "bg-emerald-400" },
    { name: "Fee Collection", pct: 92, color: "bg-blue-400" },
    { name: "Enrollment", pct: 64, color: "bg-purple-400" },
  ];
  return (
    <div className="w-full px-6 space-y-2.5">
      {rows.map((r) => (
        <div key={r.name} className="space-y-1">
          <div className="flex justify-between text-[10px] text-white/40 font-mono">
            <span>{r.name}</span>
            <span>{r.pct}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/8">
            <motion.div
              className={`h-full rounded-full ${r.color} opacity-70`}
              initial={{ width: 0 }}
              whileInView={{ width: `${r.pct}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── QR Code visual ─── */
function QRVisual() {
  const cells = Array.from({ length: 49 }, (_, i) => {
    const seed = (i * 137 + 42) % 97;
    return seed > 42;
  });
  return (
    <div className="flex items-center gap-5">
      {/* Mini QR */}
      <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(7, 1fr)" }}>
        {cells.map((filled, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-sm ${filled ? "bg-white/70" : "bg-transparent"}`}
          />
        ))}
      </div>
      {/* Status */}
      <div className="space-y-2">
        {["Order placed", "In kitchen", "Ready"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <span className={`w-1.5 h-1.5 rounded-full ${i === 1 ? "bg-amber-400 animate-pulse" : i < 1 ? "bg-emerald-400" : "bg-white/20"}`} />
            <span className="text-[10px] text-white/40 font-mono">{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Face Detection visual ─── */
function FaceVisual() {
  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      {/* Outer frame */}
      <div className="absolute inset-0 rounded-lg border border-emerald-400/30" />
      {/* Corner brackets */}
      {[
        "top-0 left-0 border-t border-l",
        "top-0 right-0 border-t border-r",
        "bottom-0 left-0 border-b border-l",
        "bottom-0 right-0 border-b border-r",
      ].map((cls, i) => (
        <div key={i} className={`absolute w-4 h-4 ${cls} border-emerald-400`} />
      ))}
      {/* Face silhouette */}
      <div className="relative flex flex-col items-center gap-1.5">
        <div className="w-9 h-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center">
          <div className="flex gap-2 mt-1">
            <div className="w-1 h-1 rounded-full bg-white/40" />
            <div className="w-1 h-1 rounded-full bg-white/40" />
          </div>
        </div>
        <div className="w-11 h-5 rounded-t-full border border-white/10 bg-white/5" />
      </div>
      {/* Scanning line */}
      <motion.div
        className="absolute inset-x-0 h-px bg-emerald-400/50"
        animate={{ top: ["10%", "90%", "10%"] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute" }}
      />
      {/* Confidence label */}
      <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-emerald-400/20 border border-emerald-400/40 px-2 py-0.5 rounded text-[9px] text-emerald-400 font-mono whitespace-nowrap">
        99.2% match
      </div>
    </div>
  );
}

const visuals = {
  "Medical RAG Chatbot": <RAGVisual />,
  "School Management System": <SchoolVisual />,
  "QR-Based Pizza Ordering System": <QRVisual />,
  "Face Detection Attendance System": <FaceVisual />,
};

const bgGlows = {
  "Medical RAG Chatbot": "radial-gradient(ellipse at 60% 0%, rgba(99,102,241,0.18) 0%, transparent 70%)",
  "School Management System": "radial-gradient(ellipse at 40% 0%, rgba(59,130,246,0.18) 0%, transparent 70%)",
  "QR-Based Pizza Ordering System": "radial-gradient(ellipse at 60% 0%, rgba(249,115,22,0.15) 0%, transparent 70%)",
  "Face Detection Attendance System": "radial-gradient(ellipse at 40% 0%, rgba(52,211,153,0.15) 0%, transparent 70%)",
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/3 w-96 h-96 bg-purple-600/8 rounded-full blur-3xl" />
        <div className="absolute left-0 bottom-1/3 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          tag="Projects"
          title="Featured Work"
          subtitle="A selection of production-grade projects built with modern technologies."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const icons = techIconMap[project.title] || [];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 hover:border-white/18 bg-[#0d0d14] transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-indigo-900/20"
              >
                {/* ── Visual header ── */}
                <div
                  className="relative h-52 flex flex-col items-center justify-center gap-4 overflow-hidden"
                  style={{ background: bgGlows[project.title] }}
                >
                  {/* Dot-grid background */}
                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />

                  {/* Top row: index + GitHub */}
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
                    <span className="text-white/20 text-xs font-mono tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-7 h-7 rounded-lg bg-white/6 border border-white/12 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/12 transition-all"
                    >
                      <FaGithub size={13} />
                    </a>
                  </div>

                  {/* Central illustration */}
                  <div className="flex items-center justify-center min-h-20 w-full">
                    {visuals[project.title]}
                  </div>

                  {/* Bottom row: tech icons */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-center gap-2">
                    {icons.map(({ Icon, label, color }) => (
                      <div
                        key={label}
                        title={label}
                        className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/10"
                      >
                        <Icon size={11} style={{ color }} />
                        <span className="text-[10px] text-white/40 font-medium">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Card body ── */}
                <div className="p-6 flex flex-col flex-1 border-t border-white/6">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-white font-semibold text-base leading-snug group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                  
                  </div>
                  <p className="text-white/40 text-sm leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-white/4 border border-white/8 text-white/40 text-[11px] rounded-lg font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
