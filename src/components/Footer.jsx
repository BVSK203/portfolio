import { motion } from "framer-motion";
import { Mail, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { hero } from "../data/portfolio";

const footerLinks = [
  { href: hero.github, Icon: FaGithub, label: "GitHub" },
  { href: hero.linkedin, Icon: FaLinkedin, label: "LinkedIn" },
  { href: `mailto:${hero.email}`, Icon: Mail, label: "Email" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative border-t border-white/8 py-12 px-4"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
        <div className="text-xl font-bold">
          <span className="text-gradient">BV</span>
          <span className="text-white/40">sk</span>
        </div>

        <div className="flex gap-4">
          {footerLinks.map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 glass flex items-center justify-center rounded-lg text-white/40 hover:text-white hover:border-indigo-500/40 transition-all duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <p className="text-white/25 text-xs text-center flex items-center gap-1.5">
          Designed & Developed with <Heart size={11} className="text-rose-400 fill-rose-400" /> by{" "}
          <span className="text-white/50">Bongani Venkatasivakumar</span> · {year}
        </p>
      </div>
    </motion.footer>
  );
}
