import { Reveal } from '../components/Reveal';
import { motion } from 'framer-motion';

const stats = [
  { n: '1+', l: 'Years Experience' },
  { n: '10+', l: 'Websites Built' },
  { n: '100%', l: 'Responsive' },
  { n: '∞', l: 'Coffee Cups' },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-14">
            <span className="font-mono text-xs text-lime">(01)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">About Me</span>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-serif text-3xl md:text-[2.7rem] leading-[1.25] tracking-tight">
                I'm a Web Developer with over <span className="text-lime">one year</span> of professional experience building custom WordPress websites from scratch — converting UI designs into <span className="italic">responsive, performant</span> sites with accessibility and cross-browser compatibility at the core.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 text-lg text-bone-dim max-w-2xl leading-relaxed">
                I enjoy solving problems through code and creating websites that are easy to maintain and delightful to use. Currently seeking international opportunities to contribute to modern web projects and keep growing as a developer.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="h-full p-6 rounded-2xl bg-panel border border-line hover:border-lime/40 transition-colors">
                  <div className="font-display text-5xl text-lime">{s.n}</div>
                  <div className="mt-2 text-sm text-bone-dim">{s.l}</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
