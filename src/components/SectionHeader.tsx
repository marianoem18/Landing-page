import type { ReactNode } from 'react';
import Reveal from './Reveal';
import Eyebrow from './ui/Eyebrow';
import LineReveal from './ui/LineReveal';

type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  /** Intro paragraph shown beside the title on large screens. */
  children: ReactNode;
  /** Grid columns and gap for the title/intro split. */
  className?: string;
  titleClassName?: string;
  introClassName?: string;
};

export default function SectionHeader({
  index,
  label,
  title,
  children,
  className = '',
  titleClassName = '',
  introClassName = '',
}: SectionHeaderProps) {
  return (
    <div className={`grid grid-cols-1 gap-6 items-end ${className}`}>
      <div>
        <Reveal>
          <Eyebrow index={index} label={label} />
        </Reveal>
        <LineReveal
          text={title}
          className={`mt-5 font-display font-semibold text-[2rem] sm:text-5xl leading-[1.05] tracking-display ${titleClassName}`}
        />
      </div>
      <Reveal delay={0.15}>
        <p className={`text-text-muted leading-relaxed ${introClassName}`}>{children}</p>
      </Reveal>
    </div>
  );
}
