import { ArrowUpIcon } from '@phosphor-icons/react';
import { CALENDLY_URL, EMAIL, LINKEDIN_URL, PORTFOLIO_URL, WHATSAPP_URL } from '../data/contact';
import { menuLinks } from '../data/content';
import Monogram from './ui/Monogram';

const contactLinks = [
  { label: 'WhatsApp', href: WHATSAPP_URL, external: true },
  { label: 'Agendar una reunión', href: CALENDLY_URL, external: true },
  { label: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { label: 'LinkedIn', href: LINKEDIN_URL, external: true },
  { label: 'Mi CV', href: PORTFOLIO_URL, external: true },
];

const columnTitle = 'font-mono text-[11px] uppercase tracking-[0.14em] text-text-dim';
const columnLink = 'text-sm text-text-muted hover:text-text transition-colors';

export default function Footer() {
  return (
    <footer className="border-t border-border pt-14 pb-8">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr] gap-x-8 gap-y-10">
          <div className="col-span-2 md:col-span-1 flex items-start gap-3">
            <Monogram className="shrink-0" />
            <div>
              <p className="font-display font-medium text-sm">Mariano González</p>
              <p className="text-xs text-text-dim mt-1 max-w-sm leading-relaxed">
                Técnico Universitario en Programación especializado en Automatización e Inteligencia Artificial para negocios.
              </p>
            </div>
          </div>

          <nav aria-label="Secciones">
            <p className={columnTitle}>Secciones</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {menuLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={l.href ?? `#${l.id}`}
                    {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className={columnLink}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={columnTitle}>Contacto</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {contactLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className={`${columnLink} break-words`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border-soft flex items-center justify-between gap-6">
          <p className="font-mono text-[11px] text-text-dim">
            © {new Date().getFullYear()} · Hecho en Tucumán, Argentina
          </p>
          <a
            href="#inicio"
            className="group inline-flex items-center gap-2 font-mono text-[11px] text-text-dim hover:text-text transition-colors"
          >
            Volver arriba
            <ArrowUpIcon size={12} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
