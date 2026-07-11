import { Reveal } from '../components/Reveal';
import { motion } from 'framer-motion';

const steps = ['Requirements', 'UI Design', 'Development', 'WP Integration', 'Testing', 'Deployment', 'Maintenance'];

export default function Process() {
  return (
    <section id="process" className="relative py-28 md:py-40 border-t border-line overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(05)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">How I Work</span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-16">Development <span className="font-serif italic text-lime">Process</span></h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-0 top-8 md:top-10 w-full h-px bg-line hidden md:block" />
          <motion.div
            className="absolute left-0 top-8 md:top-10 h-px bg-lime hidden md:block"
            initial={{ width: 0 }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
          <div className="grid md:grid-cols-7 gap-8 md:gap-2">
            {steps.map((s, i) => (
              <Reveal key={s} delay={i * 0.12}>
                <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-0">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-panel border border-lime flex items-center justify-center font-display text-2xl text-lime shrink-0"
                  >
                    {i + 1}
                  </motion.div>
                  <p className="md:mt-5 font-display text-lg leading-tight">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
