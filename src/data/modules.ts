import { CalendarDays, Church, Coins, GraduationCap, LayoutDashboard, ListChecks, Megaphone, Users, UserPlus, Layers, CalendarClock } from 'lucide-react';
import type { ComponentType } from 'react';
import type { NavModule } from '@/types';

export const MODULES: NavModule[] = [
  { id: 'membros', label: 'Membros', description: 'Cadastro completo da membria da igreja', icon: 'users' },
  { id: 'visitantes', label: 'Visitantes', description: 'Acompanhe e integre novos visitantes', icon: 'user-plus' },
  { id: 'ministerios', label: 'Ministérios', description: 'Louvor, diaconato, infantil e mais', icon: 'church' },
  { id: 'departamentos', label: 'Departamentos', description: 'Grupos e organizações internas', icon: 'layers' },
  { id: 'escalas', label: 'Escalas', description: 'Escala de voluntários por serviço', icon: 'list-checks' },
  { id: 'agenda', label: 'Agenda', description: 'Eventos e compromissos da igreja', icon: 'calendar-days' },
  { id: 'financeiro', label: 'Financeiro', description: 'Dízimos, ofertas e despesas', icon: 'coins' },
  { id: 'presenca', label: 'Presença', description: 'Registro de presença nos cultos', icon: 'calendar-clock' },
  { id: 'escola-biblica', label: 'Escola Bíblica', description: 'Turmas, professores e lições', icon: 'graduation-cap' },
  { id: 'comunicacao', label: 'Comunicação', description: 'Avisos, e-mails e mensagens', icon: 'megaphone' },
];

export const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  users: Users,
  'user-plus': UserPlus,
  church: Church,
  layers: Layers,
  'list-checks': ListChecks,
  'calendar-days': CalendarDays,
  coins: Coins,
  'calendar-clock': CalendarClock,
  'graduation-cap': GraduationCap,
  megaphone: Megaphone,
  dashboard: LayoutDashboard,
};
