import { motion } from "framer-motion";
import { CheckCircle, ExternalLink } from "lucide-react";
import { SiPython } from "react-icons/si";
import { TbCloudComputing } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { certifications } from "../data/portfolio";

/* Certificate seal SVG */
function CertSeal({ color }) {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 64 64" fill="none" className="absolute inset-0 w-full h-full">
        {/* Outer ring */}
        <circle cx="32" cy="32" r="30" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
        {/* Dashed inner ring */}
        <circle
          cx="32" cy="32" r="24"
          stroke={color} strokeWidth="1" strokeOpacity="0.5"
          strokeDasharray="4 3"
        />
        {/* Solid inner circle */}
        <circle cx="32" cy="32" r="17" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1" strokeOpacity="0.6" />
        {/* Star rays */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 360) / 8;
          const rad = (angle * Math.PI) / 180;
          const x1 = 32 + 18 * Math.cos(rad);
          const y1 = 32 + 18 * Math.sin(rad);
          const x2 = 32 + 28 * Math.cos(rad);
          const y2 = 32 + 28 * Math.sin(rad);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1" strokeOpacity="0.2" />;
        })}
      </svg>
      {/* Center check */}
      <CheckCircle size={18} style={{ color }} className="relative z-10" />
    </div>
  );
}

/* Stacked bar visual for skill coverage */
function SkillBar({ skills, color }) {
  return (
    <div className="flex gap-1 w-full">
      {skills.map((s, i) => (
        <motion.div
          key={s.label}
          className="flex-1 flex flex-col gap-1"
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 * i, duration: 0.4 }}
        >
          <div className="h-1 rounded-full bg-white/8 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: color }}
              initial={{ width: 0 }}
              whileInView={{ width: `${s.pct}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.9, ease: "easeOut" }}
            />
          </div>
          <span className="text-[9px] text-white/30 text-center font-mono truncate">{s.label}</span>
        </motion.div>
      ))}
    </div>
  );
}

const certMeta = [
  {
    key: "NPTEL Cloud Computing Certification",
    Icon: TbCloudComputing,
    color: "#38BDF8",
    glow: "rgba(56,189,248,0.15)",
    skills: [
      { label: "Cloud", pct: 90 },
      { label: "IaaS", pct: 78 },
      { label: "SaaS", pct: 72 },
      { label: "DevOps", pct: 65 },
    ],
    badge: "Elite",
    badgeColor: "text-sky-400 bg-sky-400/10 border-sky-400/30",
    year: "2024",
  },
  {
    key: "Python Full Stack Development",
    Icon: SiPython,
    color: "#4ADE80",
    glow: "rgba(74,222,128,0.15)",
    skills: [
      { label: "Python", pct: 92 },
      { label: "Django", pct: 80 },
      { label: "React", pct: 75 },
      { label: "SQL", pct: 70 },
    ],
    badge: "Certified",
    badgeColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
    year: "2023",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/3 w-96 h-64 bg-purple-600/6 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <SectionHeading
          tag="Certifications"
          title="Credentials"
          subtitle="Formal certifications demonstrating specialized knowledge."
        />

        <div className="grid sm:grid-cols-2 gap-5">
          {certifications.map((cert, i) => {
            const meta = certMeta.find((m) => m.key === cert.title) || certMeta[0];
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 hover:border-white/18 bg-[#0d0d14] transition-all duration-300 shadow-lg shadow-black/30"
              >
                {/* ── Visual header ── */}
                <div
                  className="relative h-44 flex flex-col items-center justify-center gap-4 overflow-hidden px-6"
                  style={{
                    background: `radial-gradient(ellipse at 50% 0%, ${meta.glow} 0%, transparent 70%)`,
                  }}
                >
                  {/* Dot grid */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                      backgroundSize: "20px 20px",
                    }}
                  />

                  {/* Index + year */}
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
                    <span className="text-white/20 text-[10px] font-mono">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${meta.badgeColor}`}>
                      {meta.badge}
                    </span>
                  </div>

                  {/* Seal + icon row */}
                  <div className="relative flex items-center gap-5">
                    <motion.div
                      initial={{ rotate: -15, opacity: 0 }}
                      whileInView={{ rotate: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <CertSeal color={meta.color} />
                    </motion.div>

                    <div>
                      <p className="text-white/25 text-[9px] uppercase tracking-widest mb-1">Issued by</p>
                      <div className="flex items-center gap-2">
                        <meta.Icon size={18} style={{ color: meta.color }} />
                        <span className="text-white/70 text-xs font-semibold">{cert.issuer}</span>
                      </div>
                      <p className="text-white/25 text-[10px] font-mono mt-1">Year: {meta.year}</p>
                    </div>
                  </div>

                  {/* Skill coverage bars */}
                  <div className="relative w-full">
                    <SkillBar skills={meta.skills} color={meta.color} />
                  </div>

                  {/* Bottom divider */}
                  <div
                    className="absolute bottom-0 inset-x-0 h-px"
                    style={{ background: `linear-gradient(to right, transparent, ${meta.color}40, transparent)` }}
                  />
                </div>

                {/* ── Card body ── */}
                <div className="p-5 border-t border-white/6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-white/25 text-[9px] uppercase tracking-widest mb-1.5">Certification</p>
                      <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-white/90 transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-white/35 text-xs mt-1">{cert.issuer}</p>
                    </div>
                    {/* <ExternalLink
                      size={14}
                      className="text-white/15 group-hover:text-white/40 transition-colors shrink-0 mt-1"
                    /> */}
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
