import type { Icon } from '@phosphor-icons/react';
import {
  BrowserIcon,
  LightningIcon,
  PlugsConnectedIcon,
  SparkleIcon,
  SquaresFourIcon,
} from '@phosphor-icons/react';
import { PORTFOLIO_URL } from './contact';

export type NavLink = {
  id: string;
  label: string;
  href?: string;
  external?: boolean;
};

export const navLinks: NavLink[] = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'faq', label: 'Preguntas' },
];

export const cvLink: NavLink = {
  id: 'cv',
  label: 'Mi CV',
  href: PORTFOLIO_URL,
  external: true,
};

export const contactLink: NavLink = { id: 'contacto', label: 'Contacto' };

export const menuLinks: NavLink[] = [...navLinks, cvLink, contactLink];

/** What a system covers; rotates under the hero headline. */
export const heroModules: string[] = [
  'Agenda de turnos',
  'Ventas y caja',
  'Reportes',
  'Stock',
  'Clientes',
];

export type ServiceGroup = {
  icon: Icon;
  title: string;
  description: string;
  items: string[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    icon: SquaresFourIcon,
    title: 'Sistemas y paneles',
    description: 'Gestioná stock, ventas y clientes desde un solo lugar, sin vueltas.',
    items: ['Stock', 'Ventas', 'Clientes', 'Turnos', 'Inventario', 'Paneles administrativos'],
  },
  {
    icon: LightningIcon,
    title: 'Automatización de procesos',
    description: 'Conecto tus herramientas para que el trabajo repetitivo se resuelva solo.',
    items: ['WhatsApp', 'Emails', 'Google Sheets', 'Formularios', 'Reportes', 'Integraciones'],
  },
  {
    icon: SparkleIcon,
    title: 'Inteligencia Artificial',
    description: 'Asistentes que atienden, responden y acompañan a tu equipo en tiempo real.',
    items: ['Chatbots IA', 'Agentes IA', 'Atención automática', 'IA para empleados', 'Automatización inteligente'],
  },
  {
    icon: BrowserIcon,
    title: 'Desarrollo web',
    description: 'Sitios rápidos y sistemas a medida que representan bien a tu negocio.',
    items: ['Landing pages', 'Sitios institucionales', 'Tiendas online', 'Sistemas web', 'Sistemas personalizados'],
  },
  {
    icon: PlugsConnectedIcon,
    title: 'Integraciones',
    description: 'Todo tu ecosistema digital hablando entre sí, sin cargar datos a mano.',
    items: ['WhatsApp', 'Telegram', 'Gmail', 'Google Calendar', 'Mercado Pago', 'Stripe', 'Agenda de clientes', 'Sistemas existentes'],
  },
];

export const industries: string[] = [
  'Restaurante',
  'Gimnasio',
  'Barbería',
  'Estética',
  'Tienda',
  'Consultorio',
  'Veterinaria',
  'Inmobiliaria',
  'Hotel',
  'Colegio',
  'Club',
  'Taller',
  'Ferretería',
  'Farmacia',
  'Estudio jurídico',
  'Contador',
  'Empresa',
];

export const clients: string[] = [
  'AlphaGym',
  'Strong Gym Boutique',
  'Sector B Barbería',
  'ElectroMecánica',
  'EG Estética y Solarium',
  'Laly Gym',
];

export type FAQItem = { question: string; answer: string };

export const faqs: FAQItem[] = [
  {
    question: '¿Necesito cambiar mi sistema actual?',
    answer: 'No. En la mayoría de los casos automatizo e integro lo que ya usás, sin obligarte a migrar todo de cero.',
  },
  {
    question: '¿Funciona con WhatsApp?',
    answer: 'Sí. WhatsApp es uno de los canales más usados en las automatizaciones que desarrollo, junto con Email y Telegram.',
  },
  {
    question: '¿Cuánto demora?',
    answer: 'Depende del proyecto. Una automatización simple puede estar lista en pocos días; un sistema completo lleva algunas semanas. Te doy un plazo claro después de la reunión inicial.',
  },
  {
    question: '¿Qué tipo de tareas se pueden resolver con un sistema?',
    answer: 'Casi todo lo que hoy hacés a mano y se repite: turnos, cobros, recordatorios, stock, reportes o atención por WhatsApp. En la primera charla vemos qué tiene más impacto para tu negocio.',
  },
  {
    question: '¿También desarrollás páginas web?',
    answer: 'Sí. Landing pages, sitios institucionales, tiendas online y sistemas web a medida, todo con foco en convertir visitantes en clientes.',
  },
  {
    question: '¿Ofrecés soporte?',
    answer: 'Sí, todo proyecto incluye acompañamiento posterior a la entrega para resolver dudas y ajustes.',
  },
];
