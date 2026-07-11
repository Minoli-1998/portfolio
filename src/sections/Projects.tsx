import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Layers } from "lucide-react";

// type Project = {
//   title: string;
//   tag: string;
//   year: string;
//   color: string;
//   img: string;
//   overview: string;
//   tech: string[];
//   role: string;
//   responsibilities: string[];
//   challenges: string;
//   results: string;
// };

type Project = {
  title: string;
  tag: string;
  year: string;
  color: string;
  img: string;
  url: string; // Add this
  overview: string;
  tech: string[];
  role: string;
  responsibilities: string[];
  challenges: string;
  results: string;
};

const projects: Project[] = [
  {
    title: "Royal Bliss Tours",
    tag: "Custom WordPress",
    year: "2026",
    color: "#d4ff3f",
    img: "/projects/p1.png",
    url: "https://royalblisstours.com",
    overview:
      "A fully custom WordPress theme built from a Figma design for a corporate client, focusing on a bold hero, service showcases and a fast, editable CMS.",
    tech: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript"],
    role: "Lead Frontend & WordPress Developer",
    responsibilities: [
      "Converted Figma design into a pixel-perfect responsive theme",
      "Built custom post types & ACF fields for easy editing",
      "Optimized assets to hit sub-2s load times",
    ],
    challenges:
      "Balancing rich visual animations with strong performance across older browsers required careful lazy-loading and asset budgeting.",
    results:
      "Delivered a fully self-manageable site with a 95+ performance score and zero layout shift on mobile.",
  },
  {
    title: "Simega Travels",
    tag: "Custom Wordpress",
    year: "2025",
    color: "#8b7dff",
    img: "/projects/p2.png",
    url: "https://www.simegatravels.com/",
    overview:
      "An animation-heavy single-page landing site for a creative studio, converting a high-fidelity UI design into an interactive scroll experience.",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    role: "Frontend Developer",
    responsibilities: [
      "Implemented scroll-triggered reveals and marquees",
      "Ensured full responsiveness from 320px up",
      "Cross-browser QA on Chrome, Firefox & Safari",
    ],
    challenges:
      "Recreating the designer's intended motion timing while keeping the page accessible and keyboard-navigable.",
    results:
      "Client reported a noticeable lift in engagement time and inbound enquiries after launch.",
  },
  {
    title: "Samen Reizen Lanka",
    tag: "Custom Wordpress",
    year: "2024",
    color: "#ff5722",
    img: "/projects/p3.png",
    url: "https://samenreizenlanka.com/",
    overview:
      "A WooCommerce-powered storefront with a custom-designed product grid, filtering and a streamlined checkout, themed entirely from scratch.",
    tech: ["WordPress", "WooCommerce", "PHP", "JavaScript"],
    role: "WordPress Developer",
    responsibilities: [
      "Custom product archive & single templates",
      "Content & media management setup",
      "Bug fixing and ongoing maintenance",
    ],
    challenges:
      "Overriding default WooCommerce templates cleanly without breaking future updates.",
    results:
      "A maintainable, brand-aligned store the client can update independently.",
  },
];

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-28 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(06)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">
              Selected Work
            </span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-5xl md:text-8xl tracking-tight mb-16">
            Featured <br />
            <span className="text-outline">Projects</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.1}
              className={i % 2 === 1 ? "md:mt-16" : ""}
            >
              <motion.button
                onClick={() => setOpen(p)}
                whileHover="hover"
                data-cursor="open"
                className="group w-full text-left rounded-3xl overflow-hidden border border-line bg-panel hover:border-lime/40 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <motion.img
                    src={p.img}
                    alt={p.title}
                    variants={{ hover: { scale: 1.06 } }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <span
                    className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-ink/70 backdrop-blur border border-line text-xs font-mono"
                    style={{ color: p.color }}
                  >
                    {p.tag}
                  </span>
                  <motion.span
                    variants={{ hover: { opacity: 1, y: 0 } }}
                    initial={{ opacity: 0, y: 10 }}
                    className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-lime text-ink flex items-center justify-center"
                  >
                    <ArrowUpRight size={22} />
                  </motion.span>
                </div>
                <div className="p-6 flex items-center justify-between">
                  <h3 className="font-display text-2xl md:text-3xl">
                    {p.title}
                  </h3>
                  <span className="font-mono text-sm text-bone-dim">
                    {p.year}
                  </span>
                </div>
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[170] bg-ink/80 backdrop-blur-md flex items-start md:items-center justify-center p-4 md:p-8 overflow-y-auto"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-8 rounded-3xl bg-ink-soft border border-line overflow-hidden"
            >
              <button
                onClick={() => setOpen(null)}
                data-cursor="close"
                className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-ink/70 border border-line flex items-center justify-center hover:bg-lime hover:text-ink transition-colors"
              >
                <X size={20} />
              </button>
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={open.img}
                  alt={open.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-lime/10 text-lime font-mono text-xs">
                    {open.tag}
                  </span>
                  <span className="font-mono text-xs text-bone-dim">
                    {open.year}
                  </span>
                </div>
                <h3 className="font-display text-4xl md:text-5xl mb-6">
                  {open.title}
                </h3>

                <Block label="Overview">{open.overview}</Block>
                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <div>
                    <Label>Technologies</Label>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {open.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1.5 rounded-full bg-panel border border-line text-sm"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>My Role</Label>
                    <p className="mt-3 text-bone">{open.role}</p>
                  </div>
                </div>

                <div className="mt-8">
                  <Label>Responsibilities</Label>
                  <ul className="mt-3 space-y-2">
                    {open.responsibilities.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-3 text-bone-dim"
                      >
                        <Layers size={16} className="text-lime mt-1 shrink-0" />{" "}
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-8">
                  <Block label="Challenges">{open.challenges}</Block>
                  <Block label="Results">{open.results}</Block>
                </div>

                <div className="mt-8">
                  <a
                    href={open.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-lime bg-lime px-6 py-3 text-sm font-medium text-ink transition-all duration-300 hover:scale-105 hover:bg-transparent hover:text-lime"
                  >
                    Visit Website
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-lime">
      {children}
    </span>
  );
}
function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <p className="mt-3 text-bone-dim leading-relaxed">{children}</p>
    </div>
  );
}
