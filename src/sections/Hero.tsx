import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, Sparkles } from "lucide-react";
import Magnetic from "../components/Magnetic";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const op = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const line = (words: string[], base: number) => (
    <span className="block">
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{
            delay: 1.5 + base + i * 0.08,
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </span>
  );

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-24"
    >
      {/* backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-20 w-[45vw] h-[45vw] rounded-full bg-lime/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full bg-violet/10 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <motion.div
        style={{ y, opacity: op }}
        className="max-w-[1400px] mx-auto w-full px-5 md:px-10"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-bone-dim">
            Available for international opportunities
          </span>
        </motion.div>

        <h1 className="font-display text-[8vw] md:text-[5.5vw] leading-[0.85] tracking-tight">
          {line(["Hi,", "I'm"], 0)}
          <span className="text-lime">{line(["Minoli"], 0.16)}</span>
          <span className="flex items-center gap-4 flex-wrap">
            {line(["Bhagya"], 0.24)}
            <motion.span
              initial={{ scale: 0, rotate: -60 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 2.2, type: "spring" }}
              className="spin-slow inline-block"
            >
              <Sparkles className="text-lime" size={48} />
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="max-w-xl text-lg md:text-xl text-bone-dim leading-relaxed"
          >
            Web Developer specializing in{" "}
            <span className="text-bone font-serif italic">
              custom WordPress development.
            </span>{" "}
            I build responsive, user-focused websites and transform UI designs
            into fast, functional experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.8 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.5}>
              <a
                href="#work"
                data-cursor="view"
                className="group flex items-center gap-3 px-7 py-4 rounded-full bg-lime text-ink font-semibold hover:bg-bone transition-colors"
              >
                View My Work
                <ArrowDownRight
                  className="group-hover:rotate-45 transition-transform"
                  size={20}
                />
              </a>
            </Magnetic>
            <Magnetic strength={0.5}>
              <a
                href="#contact"
                data-cursor="say hi"
                className="px-7 py-4 rounded-full border border-line text-bone hover:border-lime hover:text-lime transition-colors font-medium"
              >
                Contact Me
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-px h-8 bg-gradient-to-b from-lime to-transparent"
        />
      </motion.div>
    </section>
  );
}
