type EyebrowProps = {
  index: string;
  label: string;
  className?: string;
};

/** Numbered section label, e.g. "01 — Proyectos". */
export default function Eyebrow({ index, label, className = '' }: EyebrowProps) {
  return (
    <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em] text-text-muted ${className}`}>
      <span className="text-accent tabular-nums">{index}</span>
      <span aria-hidden="true" className="h-px w-6 bg-border" />
      {label}
    </p>
  );
}
