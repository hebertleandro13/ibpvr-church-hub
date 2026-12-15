import { CalendarDays, ChevronRight, Coins, CalendarClock, UserPlus, Users, Church, ListChecks, Megaphone } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { MODULES, ICON_MAP } from '@/data/modules';
import type { AppUser, ModuleId } from '@/types';

interface DashboardProps {
  user: AppUser;
}

const summaryCards = [
  { label: 'Membros cadastrados', value: '0', icon: Users, module: 'membros' as ModuleId, empty: 'Ainda não há membros cadastrados.' },
  { label: 'Visitantes registrados', value: '0', icon: UserPlus, module: 'visitantes' as ModuleId, empty: 'Nenhum visitante registrado até o momento.' },
  { label: 'Ministérios ativos', value: '0', icon: Church, module: 'ministerios' as ModuleId, empty: 'Nenhum ministério ativo por enquanto.' },
  { label: 'Saldo financeiro', value: 'R$ 0,00', icon: Coins, module: 'financeiro' as ModuleId, empty: 'Nenhum lançamento financeiro registrado.' },
];

export default function Dashboard({ user }: DashboardProps) {
  const navigate = useNavigate();
  const onNavigate = (id: ModuleId) => navigate({ to: `/${id}` });
  const upcomingEvents: never[] = [];
  const volunteerScales: never[] = [];
  const announcements: never[] = [];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-navy-900 to-navy-700 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">Painel administrativo</p>
        <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Olá, {user.name}</h1>
        <p className="mt-2 max-w-xl text-sm text-navy-100">
          Este é o resumo geral da igreja. Conforme os dados forem cadastrados nos módulos, eles
          aparecerão aqui automaticamente.
        </p>
      </div>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">Resumo geral</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.label}
                onClick={() => onNavigate(card.module)}
                className="rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50">
                    <Icon className="h-5 w-5 text-navy-700" />
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-300" />
                </div>
                <p className="mt-4 text-2xl font-bold text-navy-900">{card.value}</p>
                <p className="mt-0.5 text-sm text-slate-500">{card.label}</p>
                <p className="mt-2 text-xs text-slate-400">{card.empty}</p>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-navy-900">Próximas atividades e eventos</h2>
            <button
              onClick={() => onNavigate('agenda')}
              className="text-xs font-semibold text-gold-700 hover:text-gold-800"
            >
              Ver agenda
            </button>
          </div>
          {upcomingEvents.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-10 text-center">
              <CalendarDays className="h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm font-medium text-navy-900">Nenhum evento agendado</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Os próximos cultos, reuniões e atividades da igreja aparecerão aqui.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {upcomingEvents.map((item) => (
                <li key={item} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-navy-900">Escalas de voluntários</h2>
            <button
              onClick={() => onNavigate('escalas')}
              className="text-xs font-semibold text-gold-700 hover:text-gold-800"
            >
              Ver escalas
            </button>
          </div>
          {volunteerScales.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-10 text-center">
              <ListChecks className="h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm font-medium text-navy-900">Nenhuma escala publicada</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Quando as escalas de voluntários forem montadas, elas aparecerão aqui.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {volunteerScales.map((item) => (
                <li key={item} className="py-3 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-navy-900">Avisos importantes</h2>
            <button
              onClick={() => onNavigate('comunicacao')}
              className="text-xs font-semibold text-gold-700 hover:text-gold-800"
            >
              Ver comunicação
            </button>
          </div>
          {announcements.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 py-10 text-center">
              <Megaphone className="h-8 w-8 text-slate-300" />
              <p className="mt-3 text-sm font-medium text-navy-900">Nenhum aviso publicado</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Comunicados importantes para a igreja serão exibidos nesta área.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {announcements.map((item) => (
                <li key={item} className="py-3 first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl bg-navy-950 p-6 shadow-card">
          <h2 className="font-semibold text-white">Comece por aqui</h2>
          <p className="mt-1 text-sm text-navy-200">
            Para que o painel mostre informações reais, comece cadastrando os dados nos módulos abaixo.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                { id: 'membros' as ModuleId, icon: Users, label: 'Cadastrar membros' },
                { id: 'agenda' as ModuleId, icon: CalendarDays, label: 'Criar eventos' },
                { id: 'escalas' as ModuleId, icon: ListChecks, label: 'Montar escalas' },
                { id: 'comunicacao' as ModuleId, icon: Megaphone, label: 'Publicar avisos' },
              ]
            ).map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className="flex items-center gap-3 rounded-xl bg-navy-900 px-4 py-3 text-left text-sm font-medium text-white transition hover:bg-navy-800"
              >
                <Icon className="h-4 w-4 text-gold-400" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">Módulos do sistema</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
          {MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.icon];
            if (!Icon) return null;
            return (
              <button
                key={mod.id}
                onClick={() => onNavigate(mod.id)}
                className="group flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 transition group-hover:bg-gold-500">
                  <Icon className="h-5 w-5 text-gold-400 transition group-hover:text-navy-950" />
                </span>
                <p className="mt-4 font-semibold text-navy-900">{mod.label}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">{mod.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gold-700 opacity-0 transition group-hover:opacity-100">
                  Acessar <ChevronRight className="h-3 w-3" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
