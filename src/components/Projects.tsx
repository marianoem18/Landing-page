import { useCallback, useEffect, useRef, useState, type UIEvent } from 'react';
import { AnimatePresence, m, useInView, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { projects, type Project } from '../data/projects';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import ProjectFrame, { type FrameTransition } from './projects/ProjectFrame';
import ProjectLightbox from './projects/ProjectLightbox';

const AUTOPLAY_MS = 5000;
const pad = (n: number) => String(n).padStart(2, '0');

type Selection = { project: number; image: number };
type View = Selection & { transition: FrameTransition };

function MobileGallery({ project, onOpen }: { project: Project; onOpen: (image: number) => void }) {
  const [active, setActive] = useState(0);
  const count = project.images.length;

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const track = event.currentTarget;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let closestDistance = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const slide = child as HTMLElement;
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      if (distance < closestDistance) {
        closest = i;
        closestDistance = distance;
      }
    });
    setActive(closest);
  };

  return (
    <div className="lg:hidden">
      <div
        onScroll={handleScroll}
        className="relative -mx-5 sm:-mx-8 px-5 sm:px-8 flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        {project.images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => onOpen(i)}
            className="w-[86%] sm:w-[70%] shrink-0 snap-center rounded-2xl border border-border bg-surface overflow-hidden active:scale-[0.99] transition-transform"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[1916/861] object-cover object-top"
            />
            <span className="block px-3 py-2.5 text-left font-mono text-[10px] text-text-muted truncate border-t border-border">
              {img.frameLabel}
            </span>
          </button>
        ))}
      </div>

      {count > 1 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <span aria-hidden="true" className="flex items-center gap-1.5">
            {project.images.map((img, i) => (
              <span
                key={img.src}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  i === active ? 'w-5 bg-accent' : 'w-1.5 bg-border'
                }`}
              />
            ))}
          </span>
          <span className="font-mono text-[11px] text-text-dim tabular-nums">
            captura {active + 1}/{count}
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectBlock({
  project,
  index,
  total,
  onActive,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  onActive: (index: number) => void;
  onOpen: (image: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article ref={ref} className="lg:min-h-[var(--block)] flex flex-col justify-center gap-8 py-4 lg:py-16 lg:pl-12">
      <MobileGallery project={project} onOpen={onOpen} />

      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-text-dim tabular-nums">
            {pad(index + 1)}/{pad(total)}
          </span>
          {project.badge && (
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-dim border border-accent/30 text-accent text-xs font-medium px-3 py-1">
              <span className="breathe w-1.5 h-1.5 rounded-full bg-accent" />
              {project.badge}
            </span>
          )}
        </div>

        <h3 className="mt-5 font-display font-semibold text-2xl sm:text-[2rem] leading-[1.1] tracking-[-0.025em] max-w-[24ch]">
          {project.title}
        </h3>
        <p className="mt-4 text-[15px] text-text-muted leading-relaxed max-w-[58ch]">{project.description}</p>

        <ul className="mt-8 border-t border-border divide-y divide-border-soft">
          {project.highlights.map((h) => (
            <li key={h.text} className="flex items-start gap-4 py-3.5">
              <h.icon size={18} weight="light" className="text-accent shrink-0 mt-0.5" />
              <span className="text-sm text-text-muted leading-snug">{h.text}</span>
            </li>
          ))}
        </ul>

        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-border text-text font-medium text-sm pl-5 pr-4 py-2.5 hover:border-accent/50 hover:text-accent transition-colors active:scale-[0.98]"
          >
            {project.link.label}
            <ArrowUpRightIcon size={14} />
          </a>
        )}
      </Reveal>
    </article>
  );
}

export default function Projects() {
  const [view, setView] = useState<View>({ project: 0, image: 0, transition: 'project' });
  const [lightbox, setLightbox] = useState<Selection | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listInView = useInView(listRef, { margin: '-20% 0px' });
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start center', 'end center'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const handleActive = useCallback((index: number) => {
    setView((v) => (v.project === index ? v : { project: index, image: 0, transition: 'project' }));
  }, []);

  const selectImage = useCallback((image: number) => {
    setView((v) => (v.image === image ? v : { ...v, image, transition: 'image' }));
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const changeLightboxImage = useCallback(
    (image: number) => setLightbox((l) => (l ? { ...l, image } : l)),
    [],
  );

  const active = projects[view.project];
  const autoplay = listInView && !reduceMotion && !lightbox && active.images.length > 1;

  useEffect(() => {
    if (!autoplay) return;
    const count = projects[view.project].images.length;
    const id = window.setTimeout(
      () => setView((v) => ({ ...v, image: (v.image + 1) % count, transition: 'image' })),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(id);
  }, [view, autoplay]);

  return (
    <section id="proyectos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeader
          index="01"
          label="Proyectos"
          title="Sistemas hechos para negocios reales"
          className="lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
          titleClassName="max-w-[18ch]"
          introClassName="max-w-[52ch] lg:ml-auto"
        >
          Sistemas de gestión que hoy se usan todos los días en gimnasios, una barbería, un taller electromecánico y un centro de estética, y plataformas nuevas como Mónaco Eventos, un buscador de salones y proveedores para eventos.
        </SectionHeader>

        {/* --block is the height of one project; the sticky frame is offset so it lines up with the first and last. */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-16 lg:gap-14 lg:[--block:65vh]">
          <div ref={listRef} className="relative flex flex-col gap-20 lg:gap-0">
            <div aria-hidden="true" className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-border">
              <m.div style={{ scaleY: progress }} className="origin-top h-full w-full bg-accent" />
            </div>
            {projects.map((project, i) => (
              <ProjectBlock
                key={project.id}
                project={project}
                index={i}
                total={projects.length}
                onActive={handleActive}
                onOpen={(image) => setLightbox({ project: i, image })}
              />
            ))}
          </div>

          <div className="hidden lg:block lg:-my-[calc(50vh_-_var(--block)_/_2)]">
            <div className="sticky top-0 h-screen flex items-center">
              <div className="relative w-full">
                <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_40%,rgb(169_139_255/0.14),transparent_70%)]" />
                <ProjectFrame
                  project={active}
                  projectIndex={view.project}
                  total={projects.length}
                  imageIndex={view.image}
                  transition={view.transition}
                  autoplayMs={autoplay ? AUTOPLAY_MS : null}
                  onSelectImage={selectImage}
                  onOpen={() => setLightbox({ project: view.project, image: view.image })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <ProjectLightbox
            project={projects[lightbox.project]}
            imageIndex={lightbox.image}
            onChange={changeLightboxImage}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
