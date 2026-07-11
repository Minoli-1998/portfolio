import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n += Math.floor(Math.random() * 8) + 3;
      if (n >= 100) {
        n = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 500);
        setTimeout(onDone, 1300);
      }
      setCount(n);
    }, 90);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] bg-ink flex flex-col items-center justify-center"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="overflow-hidden mb-6">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs tracking-[0.4em] uppercase text-bone-dim"
            >
              Minoli Bhagya — Portfolio
            </motion.p>
          </div>
          <div className="flex items-end gap-4">
            <span className="font-display text-[18vw] md:text-[12vw] leading-none text-bone">{count}</span>
            <span className="font-display text-[6vw] md:text-[4vw] leading-none text-lime mb-3">%</span>
          </div>
          <div className="w-56 h-px bg-line mt-8 overflow-hidden">
            <motion.div className="h-full bg-lime" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
