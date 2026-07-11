import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState('');
  const [hidden, setHidden] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const ringX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.6 });
  const touch = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) { touch.current = true; return; }
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const inter = t.closest('[data-cursor]');
      if (inter) {
        setHovering(true);
        setLabel(inter.getAttribute('data-cursor') || '');
      } else {
        setHovering(false);
        setLabel('');
      }
    };
    const leave = () => setHidden(true);
    const enter = () => setHidden(false);
    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseenter', enter);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseenter', enter);
    };
  }, [x, y]);

  if (touch.current) return null;

  return (
    <div className="hidden md:block" style={{ opacity: hidden ? 0 : 1 }}>
      <motion.div
        className="fixed top-0 left-0 z-[200] pointer-events-none rounded-full mix-blend-difference"
        style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-lime" />
      </motion.div>
      <motion.div
        className="fixed top-0 left-0 z-[199] pointer-events-none flex items-center justify-center"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 74 : 34, height: hovering ? 74 : 34 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className="w-full h-full rounded-full border border-lime/60 flex items-center justify-center">
          {label && (
            <span className="font-mono text-[9px] uppercase tracking-wider text-lime">{label}</span>
          )}
        </div>
      </motion.div>
    </div>
  );
}
