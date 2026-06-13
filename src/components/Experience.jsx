import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { experiences } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4">
      {/* Subtle bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          tag="Experience"
          title="Work History"
          subtitle="Building real-world products and AI-powered systems across full-stack roles."
        />

        <div className="relative">
          {/* Timeline vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-6 w-5 h-5 rounded-full bg-indigo-500 border-2 border-[#0A0A0A] hidden sm:flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.01, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="glass rounded-2xl p-6 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg leading-tight">{exp.title}</h3>
                      <p className="text-indigo-400 text-sm font-medium mt-0.5">{exp.company}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="glass px-3 py-1 rounded-lg text-xs text-white/50 border border-white/10">
                        {exp.period}
                      </span>
                      <p className="text-white/30 text-xs mt-1">{exp.location}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs rounded-lg font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2.5">
                    {exp.responsibilities.map((r, j) => (
                      <li key={j} className="flex gap-3 text-sm text-white/50 leading-relaxed">
                        <span className="text-indigo-500 shrink-0 mt-0.5">▸</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
