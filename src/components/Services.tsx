import { m, type Variants } from 'framer-motion';
import { serviceGroups, type ServiceGroup } from '../data/content';
import { easeOutExpo, staggerParent } from '../lib/motion';
import SectionHeader from './SectionHeader';

const pad = (n: number) => String(n).padStart(2, '0');

const row: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: index * 0.05, ease: easeOutExpo },
  }),
};

const chip: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: easeOutExpo } },
};

function ServiceRow({ group, index }: { group: ServiceGroup; index: number }) {
  return (
    <m.li
      className="group relative border-t border-border"
      custom={index}
      variants={row}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      <span
        aria-hidden="true"
        className="absolute left-0 right-0 -top-px h-px bg-accent origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.15fr] gap-x-10 gap-y-5 py-8 sm:py-10">
        <div className="flex items-start gap-4 sm:gap-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-2">
          <span className="grid place-items-center w-11 h-11 shrink-0 rounded-xl border border-border bg-surface text-text-muted transition-colors duration-500 group-hover:border-accent/30 group-hover:text-accent">
            <group.icon size={20} weight="light" />
          </span>
          <div>
            <span className="block font-mono text-[11px] text-text-dim tabular-nums">{pad(index + 1)}</span>
            <h3 className="mt-1 font-display font-medium text-[1.65rem] sm:text-4xl leading-[1.1] tracking-display">
              {group.title}
            </h3>
          </div>
        </div>
        <div>
          <p className="text-[15px] sm:text-base text-text-muted leading-relaxed max-w-[48ch]">{group.description}</p>
          <m.ul className="mt-5 flex flex-wrap gap-2" variants={staggerParent(0.04, 0.2 + index * 0.05)}>
            {group.items.map((item) => (
              <m.li
                key={item}
                variants={chip}
                className="text-[13px] text-text-muted border border-border rounded-full px-3 py-1 bg-surface/60 transition-colors group-hover:border-accent/25 group-hover:text-text"
              >
                {item}
              </m.li>
            ))}
          </m.ul>
        </div>
      </div>
    </m.li>
  );
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-24 sm:py-32 border-y border-border bg-surface/40">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(45%_55%_at_0%_0%,rgb(169_139_255/0.07),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeader
          index="02"
          label="Servicios"
          title="Servicios pensados para resolver, no para complicar"
          className="lg:grid-cols-[1fr_1.15fr] lg:gap-10"
          titleClassName="max-w-[16ch]"
          introClassName="max-w-[48ch]"
        >
          Desde automatizar una tarea puntual hasta un sistema completo para tu negocio. Empezamos por lo que más tiempo te hace perder hoy.
        </SectionHeader>

        <ul className="mt-14 sm:mt-20 border-b border-border">
          {serviceGroups.map((g, i) => (
            <ServiceRow key={g.title} group={g} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
