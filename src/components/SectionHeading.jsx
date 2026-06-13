import { motion } from "framer-motion";

export default function SectionHeading({ tag, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-16"
    >
      {tag && (
        <span className="inline-block glass px-3 py-1 text-xs text-indigo-400 rounded-full border border-indigo-500/30 mb-4 tracking-widest uppercase font-medium">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-white/40 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">{subtitle}</p>
      )}
      <div className="mt-5 flex justify-center">
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
      </div>
    </motion.div>
  );
}
