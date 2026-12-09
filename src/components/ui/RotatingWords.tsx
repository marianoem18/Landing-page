import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useInView, useReducedMotion } from 'framer-motion';
import { easeOutExpo } from '../../lib/motion';

type RotatingWordsProps = {
  words: string[];
  intervalMs?: number;
  className?: string;
};

/** Cycles through `words` one at a time; with reduced motion it lists them all instead. */
export default function RotatingWords({ words, intervalMs = 2200, className = '' }: RotatingWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), intervalMs);
    return () => window.clearInterval(id);
  }, [inView, reduceMotion, words.length, intervalMs]);

  if (reduceMotion) {
    return <span className={className}>{words.join(' · ')}</span>;
  }

  return (
    <span ref={ref} className={`relative inline-flex overflow-hidden ${className}`}>
      <span className="sr-only">{words.join(', ')}</span>
      <AnimatePresence initial={false} mode="popLayout">
        <m.span
          key={words[index]}
          aria-hidden="true"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="block whitespace-nowrap"
        >
          {words[index]}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
