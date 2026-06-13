import { motion } from "framer-motion";
import { MapPin, Calendar, BookOpen } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";

/* Animated CGPA ring */
function CGPARing({ cgpa }) {
  const pct = parseFloat(cgpa) / 10;
  const r = 34;
  const circ = 2 * Math.PI * r;

  return (
    <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 88 88" fill="none">
        {/* Track */}
        <circle cx="44" cy="44" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
        {/* Fill */}
        <motion.circle
          cx="44" cy="44" r={r}
          stroke="url(#cgpaGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: circ * (1 - pct) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeOut", delay: 0.4 }}
        />
        <defs>
          <linearGradient id="cgpaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center z-10">
        <div className="text-2xl font-bold text-white leading-none">{cgpa}</div>
        <div className="text-[10px] text-white/35 mt-0.5 tracking-wider">CGPA</div>
      </div>
    </div>
  );
}

/* Year journey timeline */
function YearTimeline({ start, end }) {
  const years = [];
  for (let y = parseInt(start); y <= parseInt(end); y++) years.push(String(y));
  return (
    <div className="flex items-center">
      {years.map((y, i) => (
        <div key={y} className="flex items-center">
          <div className="flex flex-col items-center gap-1">
            <motion.div
              className={`w-2 h-2 rounded-full ${i === years.length - 1 ? "bg-indigo-400 shadow-sm shadow-indigo-400/80" : "bg-white/20"}`}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, type: "spring", stiffness: 300 }}
            />
            <span className="text-[9px] text-white/30 font-mono">{y}</span>
          </div>
          {i < years.length - 1 && (
            <motion.div
              className="w-10 h-px bg-white/10 mb-3.5"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 + 0.06, duration: 0.3 }}
              style={{ transformOrigin: "left" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function Education() {
  const [startYear, endYear] = education.period.split("–").map((s) => s.trim());

  return (
    <section id="education" className="relative py-24 px-4">
      {/* bg glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/4 w-96 h-64 bg-indigo-600/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <SectionHeading
          tag="Education"
          title="Academic Background"
          subtitle="Foundation in Computer Science and Engineering."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          className="rounded-2xl overflow-hidden border border-white/10 hover:border-indigo-500/30 bg-[#0d0d14] transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-indigo-900/15"
        >
          {/* ── Visual header ── */}
          <div
            className="relative h-48 flex flex-col items-center justify-center gap-5 overflow-hidden px-6"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.18) 0%, transparent 70%)",
            }}
          >
            {/* Dot grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />

            {/* Year timeline */}
            <YearTimeline start={startYear} end={endYear} />

            {/* CGPA ring + degree label */}
            <div className="relative flex items-center gap-6">
              <CGPARing cgpa={education.cgpa} />

              <div>
                <p className="text-white/25 text-[10px] uppercase tracking-widest mb-1 font-medium">Degree</p>
                <p className="text-white text-sm font-semibold leading-snug max-w-52">
                  B.Tech – Computer Science & Engineering
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  <span className="text-indigo-400/80 text-[10px] font-medium">Graduated {endYear}</span>
                </div>
              </div>
            </div>

            {/* Decorative bottom line */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-linear-to-r from-transparent via-indigo-500/30 to-transparent" />
          </div>

          {/* ── Card body ── */}
          <div className="p-6 grid sm:grid-cols-3 gap-4">
            {/* Institution */}
            <div className="sm:col-span-2 space-y-1">
              <p className="text-white/25 text-[10px] uppercase tracking-widest font-medium flex items-center gap-1.5">
                <BookOpen size={10} /> Institution
              </p>
              <p className="text-white font-semibold text-sm leading-snug">{education.institution}</p>
              <p className="flex items-center gap-1 text-white/35 text-xs mt-1">
                <MapPin size={10} /> {education.location}
              </p>
            </div>

            {/* Period */}
            <div className="space-y-1">
              <p className="text-white/25 text-[10px] uppercase tracking-widest font-medium flex items-center gap-1.5">
                <Calendar size={10} /> Period
              </p>
              <p className="text-white/70 text-sm font-medium">{education.period}</p>
             
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
