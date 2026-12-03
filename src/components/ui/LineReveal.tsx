import { m } from 'framer-motion';
import { easeOutExpo, staggerParent } from '../../lib/motion';

const tags = { h1: m.h1, h2: m.h2, p: m.p };

type LineRevealProps = {
  /** A line break (`\n`) forces a new line; each line still wraps on its own. */
  text: string;
  as?: keyof typeof tags;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  /** Words from this index on are set in the muted text color. */
  dimFrom?: number;
};

const word = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: easeOutExpo } },
};

const wordMask = 'inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]';

type Word = { text: string; index: number };

/** Splits the text into lines of words, numbering the words across lines. */
function toLines(text: string): Word[][] {
  let index = 0;
  return text.split('\n').map((line) =>
    line
      .split(' ')
      .filter(Boolean)
      .map((w) => ({ text: w, index: index++ })),
  );
}

export default function LineReveal({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  stagger = 0.04,
  immediate = false,
  dimFrom,
}: LineRevealProps) {
  const lines = toLines(text);
  const multiline = lines.length > 1;
  const label = text.replaceAll('\n', ' ');
  const tone = (i: number) => (dimFrom !== undefined && i >= dimFrom ? 'text-text-muted' : '');

  const content = lines.map((line, lineIndex) => (
    <span key={lineIndex} aria-hidden="true" className={multiline ? 'block' : undefined}>
      {line.map((w, i) => (
        <span key={w.index}>
          <span className={wordMask}>
            {immediate ? (
              <span
                className={`inline-block word-rise ${tone(w.index)}`}
                style={{ animationDelay: `${delay + w.index * stagger}s` }}
              >
                {w.text}
              </span>
            ) : (
              <m.span className={`inline-block ${tone(w.index)}`} variants={word}>
                {w.text}
              </m.span>
            )}
          </span>
          {i < line.length - 1 && ' '}
        </span>
      ))}
    </span>
  ));

  if (immediate) {
    const Tag = as;
    return (
      <Tag className={className}>
        <span className="sr-only">{label}</span>
        {content}
      </Tag>
    );
  }

  const Tag = tags[as] as typeof m.h2;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={staggerParent(stagger, delay)}
    >
      <span className="sr-only">{label}</span>
      {content}
    </Tag>
  );
}
