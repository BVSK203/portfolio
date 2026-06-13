import { motion } from "framer-motion";
import { Code2, Monitor, Server, Database, Brain, Cloud, Zap, Cpu, Shield, Terminal } from "lucide-react";
import {
  SiPython, SiJavascript, SiPhp,
  SiReact, SiHtml5, SiTailwindcss, SiBootstrap,
  SiLaravel, SiFlask, SiDjango, SiNodedotjs,
  SiMongodb, SiMysql,
  SiDocker, SiGit, SiGithub,
  SiFirebase, SiLinux,
} from "react-icons/si";
import { TbVectorBezier2 } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolio";

/* ─── Brand icon + color per technology ─── */
const techConfig = {
  "Python":                   { Icon: SiPython,        color: "#4B96E6" },
  "JavaScript":               { Icon: SiJavascript,    color: "#F7DF1E" },
  "PHP":                      { Icon: SiPhp,           color: "#8892BE" },
  "React.js":                 { Icon: SiReact,         color: "#38BDF8" },
  "HTML":                     { Icon: SiHtml5,         color: "#E34F26" },
  "CSS":                      { Icon: Monitor,         color: "#1572B6" },
  "Tailwind CSS":             { Icon: SiTailwindcss,   color: "#06B6D4" },
  "Bootstrap":                { Icon: SiBootstrap,     color: "#7952B3" },
  "Laravel":                  { Icon: SiLaravel,       color: "#FF2D20" },
  "Flask":                    { Icon: SiFlask,         color: "#a0a0a0" },
  "Django":                   { Icon: SiDjango,        color: "#44B78B" },
  "Node.js":                  { Icon: SiNodedotjs,     color: "#68A063" },
  "Express.js":               { Icon: Terminal,        color: "#9CA3AF" },
  "MongoDB":                  { Icon: SiMongodb,       color: "#47A248" },
  "MySQL":                    { Icon: SiMysql,         color: "#4479A1" },
  "SQL":                      { Icon: Database,        color: "#9CA3AF" },
  "Qdrant":                   { Icon: TbVectorBezier2, color: "#a78bfa" },
  "Docker":                   { Icon: SiDocker,        color: "#2496ED" },
  "Docker Compose":           { Icon: SiDocker,        color: "#2496ED" },
  "Git":                      { Icon: SiGit,           color: "#F05032" },
  "GitHub":                   { Icon: SiGithub,        color: "#9CA3AF" },
  "Linux":                    { Icon: SiLinux,         color: "#d4d4d4" },
  "Windows":                  { Icon: Cpu,             color: "#0078D4" },
  "Prompt Engineering":       { Icon: Brain,           color: "#EC4899" },
  "Vector Embeddings":        { Icon: TbVectorBezier2, color: "#a78bfa" },
  "Semantic Search":          { Icon: Zap,             color: "#F59E0B" },
  "RAG":                      { Icon: Brain,           color: "#EC4899" },
  "LLMs":                     { Icon: Brain,           color: "#C084FC" },
  "REST APIs":                { Icon: Zap,             color: "#10B981" },
  "JWT":                      { Icon: Shield,          color: "#F59E0B" },
  "WebSockets":               { Icon: Zap,             color: "#38BDF8" },
  "Firebase Cloud Messaging": { Icon: SiFirebase,      color: "#FFCA28" },
};

/* ─── Category accent color + glow ─── */
const categoryMeta = {
  "Programming Languages": { color: "#6366f1", Icon: Code2 },
  "Frontend":              { color: "#38BDF8", Icon: Monitor },
  "Backend":               { color: "#818cf8", Icon: Server },
  "Databases":             { color: "#a855f7", Icon: Database },
  "AI & RAG":              { color: "#ec4899", Icon: Brain },
  "Cloud & DevOps":        { color: "#f97316", Icon: Cloud },
  "Technologies":          { color: "#14b8a6", Icon: Zap },
  "Operating Systems":     { color: "#94a3b8", Icon: Cpu },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-full h-64 bg-indigo-600/5 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          tag="Skills"
          title="Technical Expertise"
          subtitle="A comprehensive toolkit built through hands-on project experience."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skills.map((skill, i) => {
            const meta = categoryMeta[skill.category] || { color: "#6366f1", Icon: Code2 };
            const { color, Icon: CatIcon } = meta;

            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                style={{ "--cat-color": color }}
                className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#0d0d14] border border-white/10 hover:border-white/18 transition-all duration-300 shadow-sm hover:shadow-lg"
              >
                {/* Top accent bar */}
                <div
                  className="h-0.5 w-full shrink-0"
                  style={{ background: `linear-gradient(to right, ${color}90, ${color}20, transparent)` }}
                />

                {/* Subtle corner glow on hover */}
                <div
                  className="absolute top-0 left-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-2xl"
                  style={{ background: `${color}22` }}
                />

                {/* Header */}
                <div className="flex items-center gap-3 px-4 pt-4 pb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: `${color}18`, border: `1px solid ${color}35` }}
                  >
                    <CatIcon size={15} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white text-xs font-semibold leading-tight truncate">{skill.category}</h3>
                    <p className="text-white/25 text-[10px] mt-0.5">{skill.items.length} technologies</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="mx-4 h-px bg-white/6" />

                {/* Tech items grid */}
                <div className="grid grid-cols-2 gap-1.5 p-3 flex-1">
                  {skill.items.map((item) => {
                    const tech = techConfig[item];
                    const TechIcon = tech?.Icon || Code2;
                    const techColor = tech?.color || "#9CA3AF";
                    return (
                      <motion.div
                        key={item}
                        whileHover={{ scale: 1.04 }}
                        className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/4 border border-white/8 hover:bg-white/7 hover:border-white/15 transition-all duration-150 cursor-default group/tech"
                      >
                        <TechIcon
                          size={13}
                          style={{ color: techColor }}
                          className="shrink-0 opacity-80 group-hover/tech:opacity-100 transition-opacity"
                        />
                        <span className="text-white/45 group-hover/tech:text-white/75 text-[11px] font-medium truncate transition-colors">
                          {item}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
