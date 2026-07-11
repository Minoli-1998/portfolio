import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Magnetic from './Magnetic';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', s);
    return () => window.removeEventListener('scroll', s);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[150] transition-colors duration-500 ${scrolled ? 'bg-ink/70 backdrop-blur-xl border-b border-line' : ''}`}
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
          <a href="#top" data-cursor="home" className="flex items-center gap-2 group">
            <span className="w-3 h-3 rounded-full bg-lime group-hover:scale-150 transition-transform" />
            <span className="font-display text-lg tracking-tight">MB<span className="text-lime">.</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Magnetic key={l.href} strength={0.3}>
                <a href={l.href} data-cursor="" className="px-4 py-2 text-sm text-bone-dim hover:text-bone transition-colors relative group">
                  {l.label}
                  <span className="absolute left-4 right-4 bottom-1 h-px bg-lime scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </a>
              </Magnetic>
            ))}
            <Magnetic strength={0.4}>
              <a href="/minoli-bhagya-cv.txt" download data-cursor="grab" className="ml-3 px-5 py-2.5 rounded-full bg-lime text-ink text-sm font-semibold hover:bg-bone transition-colors">
                Resume
              </a>
            </Magnetic>
          </nav>
          <button onClick={() => setOpen(true)} data-cursor="open" className="md:hidden text-bone">
            <Menu size={26} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[160] bg-ink-soft flex flex-col"
          >
            <div className="h-20 px-5 flex items-center justify-end">
              <button onClick={() => setOpen(false)} className="text-bone"><X size={30} /></button>
            </div>
            <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="font-display text-5xl py-2 text-bone hover:text-lime transition-colors flex items-center gap-4"
                >
                  <span className="font-mono text-sm text-bone-dim">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
