import type { Icon } from '@phosphor-icons/react';
import {
  LightningIcon, UsersThreeIcon, ShieldCheckIcon,
  BarbellIcon, WalletIcon, ChartBarIcon, DatabaseIcon, KeyIcon,
  CarIcon, PackageIcon, ReceiptIcon, FileTextIcon,
  ScissorsIcon, PercentIcon, WhatsappLogoIcon,
  CalendarDotsIcon, UserListIcon, TagIcon, GlobeSimpleIcon,
  MagnifyingGlassIcon, ArrowsLeftRightIcon, CalendarCheckIcon, StorefrontIcon,
} from '@phosphor-icons/react';
import demoAlpha from '../assets/demo-alpha.webp';
import demoAlpha1 from '../assets/demo-alpha1.webp';
import demoStrong from '../assets/demo-strong.webp';
import demoMecanica from '../assets/demo-mecanica.webp';
import demoMecanica1 from '../assets/demo-mecanica1.webp';
import lalygymCheckin from '../assets/lalygym-checkin.webp';
import lalygymSocios from '../assets/lalygym-socios.webp';
import sectorb1 from '../assets/sectorb1.webp';
import sectorb2 from '../assets/sectorb2.webp';
import sectorb3 from '../assets/sectorb3.webp';
import egAgenda from '../assets/agenda-estetica.webp';
import egCaja from '../assets/caja-estetica.webp';
import egLogin from '../assets/eg-estetica.webp';
import monacoHome from '../assets/monaco-home.webp';
import monacoSalones from '../assets/monaco-salones.webp';
import monacoSalon from '../assets/monaco-salon.webp';
import monacoPanel from '../assets/monaco-panel.webp';

export type Highlight = { icon: Icon; text: string };

export type ProjectImage = { src: string; alt: string; frameLabel: string };

export type Project = {
  id: string;
  title: string;
  badge?: string;
  description: string;
  images: ProjectImage[];
  highlights: Highlight[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    id: 'lalygym',
    title: 'LalyGym — Sistema de gestión para gimnasios',
    description:
      'Check-in rápido, control de socios y pagos, copias de seguridad automáticas y accesos por puesto, todo en un panel simple pensado para el día a día del gimnasio.',
    images: [
      {
        src: lalygymCheckin,
        alt: 'Pantalla de check-in por DNI de LalyGym',
        frameLabel: 'https://gimnasio-demo-phi.vercel.app',
      },
      {
        src: lalygymSocios,
        alt: 'Panel de gestión de socios de LalyGym (datos anonimizados)',
        frameLabel: 'https://gimnasio-demo-phi.vercel.app',
      },
    ],
    highlights: [
      { icon: LightningIcon, text: 'Check-in por DNI en segundos, sin planillas ni personal extra' },
      { icon: UsersThreeIcon, text: 'Gestión de socios, pagos y vencimientos en un solo panel' },
      { icon: ShieldCheckIcon, text: 'Accesos para administrador y empleado' },
    ],
    link: { href: 'https://gimnasio-demo-phi.vercel.app', label: 'Ver sitio' },
  },
  {
    id: 'gimnasios',
    title: 'Gestión integral para gimnasios',
    badge: 'Funcionando en 2 gimnasios',
    description:
      'La evolución del sistema de LalyGym, muchísimo más completa, hoy funcionando todos los días en dos gimnasios reales: AlphaGym y Strong Gym Boutique. Cubre toda la operación del gimnasio: socios, planes, cobros, kiosco, caja y reportes, con accesos separados para administrador y empleados.',
    images: [
      {
        src: demoAlpha,
        alt: 'Pantalla de check-in por DNI de AlphaGym',
        frameLabel: 'AlphaGym — check-in por DNI',
      },
      {
        src: demoAlpha1,
        alt: 'Panel de caja diaria de AlphaGym con totales en vivo',
        frameLabel: 'AlphaGym — caja diaria',
      },
      {
        src: demoStrong,
        alt: 'Pantalla de check-in por DNI de Strong Gym Boutique',
        frameLabel: 'Strong Gym Boutique — check-in',
      },
    ],
    highlights: [
      { icon: LightningIcon, text: 'Check-in por DNI y ficha completa de cada socio' },
      { icon: BarbellIcon, text: 'Planes y membresías, con deudas y vencimientos al día' },
      { icon: WalletIcon, text: 'Cobros de gym y kiosco, con cuenta corriente por socio' },
      { icon: ChartBarIcon, text: 'Caja diaria con egresos y reportes para el administrador' },
      { icon: DatabaseIcon, text: 'Cierre de caja y copia de seguridad automática todos los días' },
      { icon: KeyIcon, text: 'Permisos según el puesto de cada empleado, con todos los datos del sistema anterior ya cargados' },
    ],
  },
  {
    id: 'electromecanica',
    title: 'ElectroMecánica — Sistema de gestión para taller',
    badge: 'En uso todos los días',
    description:
      'Sistema a medida para un taller electromecánico donde el trabajo es el eje: ingreso del vehículo, orden de trabajo, avance de estados y entrega con impacto en caja. Genera fichas de ingreso, recibos y presupuestos personalizados, todo en una sola operación.',
    images: [
      {
        src: demoMecanica1,
        alt: 'Pantalla de ingreso de vehículos de ElectroMecánica, con búsqueda por patente o cliente',
        frameLabel: 'ElectroMecánica — ingreso de vehículos',
      },
      {
        src: demoMecanica,
        alt: 'Detalle de una orden de trabajo de ElectroMecánica con recibo emitido',
        frameLabel: 'ElectroMecánica — orden de trabajo',
      },
    ],
    highlights: [
      { icon: FileTextIcon, text: 'Fichas de ingreso, recibos y presupuestos personalizados' },
      { icon: CarIcon, text: 'Clientes y vehículos con historial de trabajos y presupuestos' },
      { icon: PackageIcon, text: 'Stock por movimientos y gestión de proveedores' },
      { icon: ReceiptIcon, text: 'Cierre diario de caja y accesos separados para dueño y empleados' },
    ],
  },
  {
    id: 'sectorb',
    title: 'Sector B — Sistema de gestión para barbería',
    badge: 'En uso todos los días',
    description:
      'Sistema a medida para Sector B Barbería: cada corte queda registrado, cada barbero tiene su porcentaje y la caja cierra todos los días con copia de seguridad. A las dos semanas, el cliente recibe un recordatorio por WhatsApp para volver.',
    images: [
      {
        src: sectorb1,
        alt: 'Inicio de Sector B con cortes del día y ganancia por barbero',
        frameLabel: 'Sector B — inicio y cortes del día',
      },
      {
        src: sectorb2,
        alt: 'Caja diaria de Sector B con ingresos, egresos y medios de pago',
        frameLabel: 'Sector B — caja diaria',
      },
      {
        src: sectorb3,
        alt: 'Reportes semanales de Sector B con cortes, ganancia y adelantos por barbero',
        frameLabel: 'Sector B — reportes semanales',
      },
    ],
    highlights: [
      { icon: ScissorsIcon, text: 'Registro de cada corte, con la jornada y la ganancia de cada barbero a la vista' },
      { icon: PercentIcon, text: 'Porcentaje que le corresponde a cada barbero, más adelantos del día' },
      { icon: WalletIcon, text: 'Caja diaria con ingresos, egresos y totales en vivo por efectivo, transferencia y tarjeta' },
      { icon: ChartBarIcon, text: 'Reportes semanales de cortes, ganancia y adelantos por barbero' },
      { icon: DatabaseIcon, text: 'Cierre de caja y copia de seguridad automática todos los días' },
      { icon: WhatsappLogoIcon, text: 'Recordatorio por WhatsApp al cliente dos semanas después del servicio' },
    ],
  },
  {
    id: 'egestetica',
    title: 'EG Estética y Solarium — Agenda para centro de estética',
    description:
      'Sistema a medida para un centro de estética: cada cabina y cada profesional tiene su propia agenda, los turnos se dan, se mueven y se confirman en segundos, y cada cobro queda registrado en la caja del día. Clientes, servicios e ingresos, todo en un solo lugar.',
    images: [
      {
        src: egAgenda,
        alt: 'Agenda del día de EG Estética con turnos por cabina y profesional',
        frameLabel: 'EG Estética — agenda por cabina',
      },
      {
        src: egCaja,
        alt: 'Caja diaria de EG Estética con ingresos por origen y por medio de pago',
        frameLabel: 'EG Estética — caja del día',
      },
      {
        src: egLogin,
        alt: 'Pantalla de ingreso del personal de EG Estética y Solarium',
        frameLabel: 'EG Estética — acceso del personal',
      },
    ],
    highlights: [
      { icon: CalendarDotsIcon, text: 'Agenda por cabina y profesional: arrastrás un turno para moverlo o cambiar su duración' },
      { icon: GlobeSimpleIcon, text: 'Reserva pública para que los clientes saquen turno solos' },
      { icon: UserListIcon, text: 'Ficha de cada cliente con sus datos y el historial de turnos y servicios' },
      { icon: TagIcon, text: 'Catálogo de servicios con precio y duración, para dar turnos sin errores' },
      { icon: WalletIcon, text: 'Cobros por efectivo, transferencia y tarjeta, más packs y gift cards' },
      { icon: ChartBarIcon, text: 'Caja diaria con cierres e ingresos por período, desde el panel principal' },
    ],
  },
  {
    id: 'monaco',
    title: 'Mónaco Eventos — Buscador de salones y proveedores',
    description:
      'Plataforma para organizar eventos en Tucumán: el cliente busca salones y proveedores por tipo de evento, fecha e invitados, compara precios y fechas libres, y pide su reserva en un minuto. Cada dueño de salón tiene su panel para responder solicitudes y manejar su calendario.',
    images: [
      {
        src: monacoHome,
        alt: 'Inicio de Mónaco Eventos con el buscador por tipo de evento, fecha e invitados',
        frameLabel: 'https://monaco-eventos.vercel.app',
      },
      {
        src: monacoSalones,
        alt: 'Listado de salones de Mónaco Eventos con filtros, puntuación y próxima fecha libre',
        frameLabel: 'Mónaco Eventos — salones',
      },
      {
        src: monacoSalon,
        alt: 'Ficha del Salón Mónaco con galería de fotos',
        frameLabel: 'Mónaco Eventos — ficha del salón',
      },
      {
        src: monacoPanel,
        alt: 'Panel del dueño del salón con métricas, solicitudes y calendario',
        frameLabel: 'Mónaco Eventos — panel del salón',
      },
    ],
    highlights: [
      { icon: MagnifyingGlassIcon, text: 'Búsqueda por tipo de evento, fecha, cantidad de invitados y precio' },
      { icon: ArrowsLeftRightIcon, text: 'Comparación de hasta 3 salones lado a lado, más favoritos' },
      { icon: CalendarCheckIcon, text: 'Fechas libres a la vista y presupuesto estimado según los invitados' },
      { icon: WhatsappLogoIcon, text: 'Solicitud de reserva en un minuto, con respuesta del salón por WhatsApp' },
      { icon: StorefrontIcon, text: 'Panel para cada salón: solicitudes, calendario y métricas de consultas' },
    ],
    link: { href: 'https://monaco-eventos.vercel.app', label: 'Ver sitio' },
  },
];
