import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, Send, Check } from "lucide-react";
import Magnetic from "../components/Magnetic";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.msg}`,
    );
    window.location.href = `mailto:minoli.bhagya@example.com?subject=Portfolio Enquiry&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputCls =
    "w-full bg-transparent border-b border-line py-4 text-lg text-bone placeholder:text-bone-dim focus:border-lime outline-none transition-colors";

  return (
    <section
      id="contact"
      className="relative py-28 md:py-40 border-t border-line"
    >
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(08)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">
              Get In Touch
            </span>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <Reveal>
              <h2 className="font-display text-6xl md:text-8xl tracking-tight leading-[0.9]">
                Let's build <br />
                <span className="font-serif italic text-lime">
                  something
                </span>{" "}
                <br />
                great.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-12 space-y-4">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    val: "mbhagyagunathilake@gmail.com",
                    href: "mailto:mbhagyagunathilake@gmail.com",
                  },
                  {
                    icon: Linkedin,
                    label: "LinkedIn",
                    val: "/in/minoli-bhagya",
                    href: "https://www.linkedin.com/in/minoli-gunathilake-1b2655223/",
                  },
                  {
                    icon: Github,
                    label: "GitHub",
                    val: "/minoli-bhagya",
                    href: "https://github.com/Minoli-1998",
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    val: "Sri Lanka — open to relocate",
                    href: "https://maps.app.goo.gl/zYix5mCuyn8Wj5qv7",
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor=""
                    className="group flex items-center gap-4 p-4 rounded-xl border border-line hover:border-lime/40 hover:bg-panel transition-colors"
                  >
                    <span className="w-11 h-11 rounded-lg bg-lime/10 text-lime flex items-center justify-center group-hover:bg-lime group-hover:text-ink transition-colors">
                      <c.icon size={20} />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-bone-dim">
                        {c.label}
                      </div>
                      <div className="text-bone">{c.val}</div>
                    </div>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <form
              onSubmit={submit}
              className="p-8 md:p-10 rounded-3xl bg-panel border border-line"
            >
              <div className="space-y-8">
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-bone-dim">
                    Your Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-bone-dim">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="jane@company.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-bone-dim">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.msg}
                    onChange={(e) => setForm({ ...form, msg: e.target.value })}
                    placeholder="Tell me about your project..."
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <Magnetic strength={0.3}>
                  <button
                    type="submit"
                    data-cursor="send"
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-full bg-lime text-ink font-semibold hover:bg-bone transition-colors"
                  >
                    {sent ? (
                      <>
                        <Check size={20} /> Opening mail…
                      </>
                    ) : (
                      <>
                        Send Message <Send size={18} />
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-[1400px] mx-auto px-5 md:px-10 mt-28 pt-10 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <span className="font-display text-lg">
          Minoli Bhagya<span className="text-lime">.</span>
        </span>
        <span className="font-mono text-xs text-bone-dim">
          © {new Date().getFullYear()} — Designed & built with care
        </span>
        <a
          href="#top"
          data-cursor="top"
          className="font-mono text-xs text-bone-dim hover:text-lime transition-colors"
        >
          Back to top ↑
        </a>
      </motion.footer>
    </section>
  );
}
