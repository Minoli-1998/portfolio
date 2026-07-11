import { Reveal } from '../components/Reveal';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, PenTool, Wrench, Users } from 'lucide-react';

const groups = [
  { icon: Layout, title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'] },
  { icon: Code2, title: 'WordPress', items: ['Custom Theme Dev', 'CMS Customization', 'Responsive Design'] },
  { icon: Server, title: 'Backend', items: ['PHP'] },
  { icon: PenTool, title: 'Design', items: ['Figma', 'Photoshop', 'Illustrator'] },
  { icon: Wrench, title: 'Tools', items: ['VS Code', 'Git'] },
  { icon: Users, title: 'Soft Skills', items: ['Communication', 'Problem Solving', 'Teamwork', 'Time Management'] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40 border-t border-line">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs text-lime">(02)</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">Toolkit</span>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="font-display text-5xl md:text-7xl tracking-tight mb-16">Skills & <span className="text-outline-lime">Stack</span></h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                data-cursor=""
                className="group relative h-full p-7 rounded-2xl bg-panel border border-line overflow-hidden hover:border-lime/40 transition-colors"
              >
                <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-lime/5 group-hover:bg-lime/10 transition-colors blur-xl" />
                <g.icon className="text-lime mb-5" size={30} strokeWidth={1.5} />
                <h3 className="font-display text-2xl mb-4">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="px-3 py-1.5 rounded-full bg-ink border border-line text-sm text-bone-dim group-hover:border-line/80">{it}</span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
