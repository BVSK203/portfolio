import { motion } from "framer-motion";
import { Mail, Download, ArrowDown, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { hero } from "../data/portfolio";
import resumePDF from "../data/sivakumar.pdf";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const floatVariants = {
  animate: (i) => ({
    y: [0, -12, 0],
    transition: {
      duration: 3 + i * 0.4,
      repeat: Infinity,
      ease: "easeInOut",
      delay: i * 0.3,
    },
  }),
};

const socialLinks = (email, github, linkedin) => [
  { href: github, Icon: FaGithub, label: "GitHub" },
  { href: linkedin, Icon: FaLinkedin, label: "LinkedIn" },
  { href: `mailto:${email}`, Icon: Mail, label: "Email" },
];

export default function Hero() {
  const scroll = () =>
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* Radial glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 grid-bg opacity-60" />
      </div>

      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">
        {/* Availability badge */}
        <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 text-sm text-white/70">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Open to opportunities 
        </motion.div>

        {/* Avatar */}
        <motion.div {...fadeUp(0.2)} className="flex justify-center mb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-full glass border-2 border-indigo-500/40 flex items-center justify-center text-5xl glow-indigo">
              👨‍💻
            </div>
            <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#0A0A0A]" />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.3)} className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 leading-tight tracking-tight">
          <span className="text-white">Bongani </span>
          <span className="text-gradient">Venkatasivakumar</span>
        </motion.h1>

        {/* Title */}
        <motion.p {...fadeUp(0.4)} className="text-lg sm:text-xl md:text-2xl text-white/60 font-medium mb-6 tracking-wide">
          Full Stack Developer &nbsp;·&nbsp; AI - Applications
        </motion.p>

        {/* Tagline */}
        <motion.p {...fadeUp(0.5)} className="text-base sm:text-lg text-white/40 max-w-2xl mx-auto mb-10 leading-relaxed">
          {hero.tagline}
        </motion.p>

        {/* CTAs */}
        
        <motion.div {...fadeUp(0.6)} className="flex flex-wrap justify-center gap-3 mb-14">
          <a
            href="#projects"
            onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="px-6 py-3 glass hover:bg-white/10 text-white rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 border border-white/10"
          >
            Contact Me
          </a>
          <a
  href={resumePDF}
  download="Bongani_Venkatasivakumar_Resume.pdf"
  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all duration-200 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"

>
  Resume
</a>
      
        </motion.div>

        {/* Social links */}
        <motion.div {...fadeUp(0.7)} className="flex justify-center gap-4 mb-16">
          {socialLinks(hero.email, hero.github, hero.linkedin).map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 glass flex items-center justify-center rounded-xl text-white/50 hover:text-white hover:border-indigo-500/50 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* Floating tech badges */}
        <motion.div {...fadeUp(0.8)} className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {hero.techBadges.map((badge, i) => (
            <motion.span
              key={badge}
              custom={i}
              variants={floatVariants}
              animate="animate"
              className="glass px-3 py-1.5 text-xs text-white/60 rounded-lg border border-white/10 hover:border-indigo-500/40 hover:text-indigo-300 transition-all duration-200 cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hover:text-white/60 transition-colors"
        aria-label="Scroll down"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}
