import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { hero } from "../data/portfolio";

const contactInfo = [
  { Icon: Mail, label: "Email", value: hero.email, href: `mailto:${hero.email}` },
  { Icon: Phone, label: "Phone", value: hero.phone, href: `tel:${hero.phone}` },
  { Icon: FaGithub, label: "GitHub", value: "BVSK203", href: hero.github },
  { Icon: FaLinkedin, label: "LinkedIn", value: "bongani-venkatasivakumar", href: hero.linkedin },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:${hero.email}?subject=Portfolio%20Contact%20from%20${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0AFrom:%20${encodeURIComponent(form.email)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-175 h-75 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          tag="Contact"
          title="Let's Work Together"
          subtitle="Open to full-time roles, collaborations, and interesting projects."
        />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <p className="text-white/45 text-sm leading-relaxed mb-6">
              Feel free to reach out for job opportunities, project collaborations, or just a friendly chat about technology, AI, and development.
            </p>

            {contactInfo.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label !== "Email" && item.label !== "Phone" ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ x: 4, scale: 1.01 }}
                className="flex items-center gap-4 glass p-4 rounded-xl border border-white/10 hover:border-indigo-500/40 transition-all duration-200 group"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-500/15 flex items-center justify-center shrink-0 group-hover:bg-indigo-500/25 transition-colors">
                  <item.Icon size={18} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-white/35 text-xs">{item.label}</p>
                  <p className="text-white/75 text-sm font-medium group-hover:text-white transition-colors">{item.value}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Contact form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="glass rounded-2xl p-7 border border-white/10 space-y-5"
          >
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Name</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500/60 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 outline-none transition-colors duration-200"
              />
            </div>
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Email</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500/60 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 outline-none transition-colors duration-200"
              />
            </div>
            <div>
              <label className="block text-xs text-white/40 mb-1.5 font-medium uppercase tracking-wider">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the opportunity or project..."
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500/60 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 outline-none transition-colors duration-200 resize-none"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/25"
            >
              {sent ? (
                <><CheckCircle size={16} /> Sent! Check your email client</>
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
