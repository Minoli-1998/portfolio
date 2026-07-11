import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  { n: '01', t: 'Custom WordPress Theme Development', d: 'Bespoke themes coded from scratch — no bloated page builders, just clean, maintainable code.' },
  { n: '02', t: 'Responsive Website Development', d: 'Pixel-perfect layouts that adapt flawlessly across every device and screen size.' },
  { n: '03', t: 'UI / Figma to Website Conversion', d: 'Turning static designs into living, breathing, interactive websites.' },
  { n: '04', t: 'Website Maintenance & Bug Fixing', d: 'Keeping your site healthy, secure and running smoothly over time.' },
  { n: '05', t: 'Performance Optimization', d: 'Faster load times, better Core Web Vitals, happier visitors.' },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="services" className="relative py-28 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(03)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">What I Do</span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-14">Services</h2>
        </Reveal>

        <div className="border-t border-line">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.05}>
              <motion.div
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                data-cursor=""
                className="group relative border-b border-line py-8 md:py-10 px-2 md:px-6 flex items-start gap-6 overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-lime -z-0"
                  initial={false}
                  animate={{ y: active === i ? '0%' : '101%' }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                <span className={`relative font-mono text-sm mt-2 transition-colors ${active === i ? 'text-ink' : 'text-lime'}`}>{s.n}</span>
                <div className="relative flex-1">
                  <h3 className={`font-display text-2xl md:text-4xl tracking-tight transition-colors ${active === i ? 'text-ink' : 'text-bone'}`}>{s.t}</h3>
                  <motion.p
                    initial={false}
                    animate={{ height: active === i ? 'auto' : 0, opacity: active === i ? 1 : 0 }}
                    className="overflow-hidden text-ink/80 max-w-xl md:text-lg"
                  >
                    <span className="block pt-3">{s.d}</span>
                  </motion.p>
                </div>
                <ArrowUpRight className={`relative mt-1 transition-all ${active === i ? 'text-ink rotate-0' : 'text-bone-dim -rotate-45'}`} size={28} />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
