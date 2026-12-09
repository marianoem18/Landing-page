import { useRef, type PointerEvent } from 'react';
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { clients, heroModules } from '../data/content';
import { useMediaQuery } from '../lib/useMediaQuery';
import LineReveal from './ui/LineReveal';
import RotatingWords from './ui/RotatingWords';
import LiveConsole from './hero/LiveConsole';

const TILT_DEG = 5;
const tiltSpring = { stiffness: 120, damping: 18, mass: 0.6 };

const enterDelay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  // Parallax and tilt only where the copy and the console sit side by side.
  const depth = isDesktop && !reduceMotion;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const copyOpacity = useTransform(scrollYProgress, [0.2, 0.9], [1, 0.15]);
  const consoleY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const consoleScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-TILT_DEG, TILT_DEG]), tiltSpring);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [TILT_DEG, -TILT_DEG]), tiltSpring);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!depth || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const copyStyle = depth ? { y: copyY, opacity: copyOpacity } : undefined;

  return (
    <section
      ref={sectionRef}
      id="inicio"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100dvh] flex items-center pt-28 pb-20 lg:pt-36 overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="hero-grid absolute inset-0" />
        <div className="aura-blob aura-blob-a" />
        <div className="aura-blob aura-blob-b" />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg"
      />

      <div className="relative w-full mx-auto max-w-[1400px] px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-x-16 gap-y-12 lg:gap-y-0 items-center">
        <m.div style={copyStyle} className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <LineReveal
            as="h1"
            immediate
            delay={0.1}
            stagger={0.06}
            dimFrom={3}
            text={'Todo tu negocio\nen un solo sistema.'}
            className="hero-title font-display font-semibold tracking-display text-text"
          />

          <p
            className="fade-up mt-6 sm:mt-7 flex items-center gap-3 font-display font-medium text-xl sm:text-2xl tracking-tight"
            style={enterDelay(0.5)}
          >
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-accent/70" />
            <RotatingWords words={heroModules} className="text-accent" />
          </p>

          <p className="fade-up mt-5 text-base sm:text-lg text-text-muted max-w-[44ch] leading-relaxed" style={enterDelay(0.6)}>
            Sistemas de gestión a medida para ahorrar tiempo y vender más.
          </p>

          <div className="fade-up mt-9 flex gap-3" style={enterDelay(0.7)}>
            <a
              href="#contacto"
              className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-accent text-bg font-medium text-[15px] pl-6 pr-5 py-3.5 shadow-[0_10px_30px_-12px_rgb(169_139_255/0.7)] hover:bg-accent-strong transition-[background-color,transform] active:scale-[0.98]"
            >
              Escribime
              <ArrowRightIcon size={16} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#proyectos"
              className="flex-1 sm:flex-none inline-flex items-center justify-center rounded-full border border-border text-text font-medium text-[15px] px-6 py-3.5 hover:border-text-dim hover:bg-surface transition-colors active:scale-[0.98]"
            >
              Ver proyectos
            </a>
          </div>
        </m.div>

        <div className="console-in lg:col-start-2 lg:row-start-1 lg:row-span-2" style={enterDelay(0.35)}>
          <m.div style={depth ? { y: consoleY, scale: consoleScale } : undefined}>
            <m.div style={depth ? { rotateX, rotateY, transformPerspective: 1200 } : undefined}>
              <LiveConsole />
            </m.div>
          </m.div>
        </div>

        <m.div style={copyStyle} className="lg:col-start-1 lg:row-start-2 lg:self-start lg:mt-14">
          <div className="fade-up pt-6 border-t border-border max-w-[560px]" style={enterDelay(0.85)}>
            <p className="text-sm text-text-dim">Negocios que ya trabajan con mis sistemas</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {clients.map((name) => (
                <li key={name} className="font-display font-medium text-[15px] text-text-muted tracking-tight">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </m.div>
      </div>
    </section>
  );
}
