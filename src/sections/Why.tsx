import { Reveal } from '../components/Reveal';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Boxes, Gauge, MessageSquare, LifeBuoy } from 'lucide-react';

const reasons = [
  { icon: Code2, t: 'Clean Code', d: 'Readable, maintainable, well-structured.' },
  { icon: Smartphone, t: 'Responsive Design', d: 'Flawless on every screen size.' },
  { icon: Boxes, t: 'Custom WordPress', d: 'Themes built from scratch, no bloat.' },
  { icon: Gauge, t: 'Performance Focused', d: 'Fast loads & great Core Web Vitals.' },
  { icon: MessageSquare, t: 'Reliable Communication', d: 'Clear, consistent updates.' },
  { icon: LifeBuoy, t: 'Ongoing Support', d: 'Here long after launch day.' },
];

export default function Why() {
  return (
    <section className="relative py-28 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(07)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">The Value</span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-16">Why Work <span className="text-lime">With Me</span></h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reasons.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.07}>
              <motion.div whileHover={{ y: -6 }} className="group h-full p-8 rounded-2xl bg-panel border border-line hover:border-lime/40 transition-colors flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-lime/10 flex items-center justify-center shrink-0 group-hover:bg-lime group-hover:text-ink transition-colors text-lime">
                  <r.icon size={22} />
                </div>
                <div>
                  <h3 className="font-display text-xl">{r.t}</h3>
                  <p className="mt-1 text-bone-dim text-sm">{r.d}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 p-8 md:p-12 rounded-3xl bg-lime text-ink flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.3em]">Education</span>
              <h3 className="font-display text-3xl md:text-4xl mt-2">BSc in Computer Science</h3>
              <p className="mt-1 text-ink/70">University of Ruhuna, Sri Lanka</p>
            </div>
            <div className="font-display text-6xl md:text-8xl text-ink/20">2024</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
