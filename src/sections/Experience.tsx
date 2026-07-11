import { Reveal } from '../components/Reveal';
import { motion } from 'framer-motion';

const points = [
  'Developed responsive websites from provided UI designs.',
  'Built custom WordPress themes using HTML, CSS, JavaScript and PHP.',
  'Customized websites according to client requirements.',
  'Managed website content and media.',
  'Maintained websites, fixed bugs and optimized performance.',
  'Ensured responsiveness and cross-browser compatibility.',
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(04)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">Career</span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-16">Experience</h2>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 p-8 rounded-2xl bg-panel border border-line">
              <span className="inline-block px-3 py-1 rounded-full bg-lime/10 text-lime font-mono text-xs mb-5">Sep 2024 — Jun 2026</span>
              <h3 className="font-display text-3xl leading-tight">Web Developer</h3>
              <p className="mt-2 text-bone-dim">Ignite Media Vision (PVT) Ltd.</p>
              <div className="mt-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
                <span className="text-sm text-bone-dim">Current role</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-8 space-y-3">
            {points.map((p, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div whileHover={{ x: 8 }} className="group flex items-start gap-5 p-6 rounded-xl border border-line hover:border-lime/40 hover:bg-panel transition-colors">
                  <span className="font-mono text-xs text-lime mt-1 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-lg text-bone group-hover:text-bone transition-colors">{p}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
