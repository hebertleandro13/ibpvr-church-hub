import { useState, type ComponentType, type ReactNode } from 'react';
import { Link, useLocation, useRouter } from '@tanstack/react-router';
import { Church, LayoutDashboard, LogOut, Menu, UserCog, X, ChevronRight } from 'lucide-react';
import { MODULES, ICON_MAP } from '@/data/modules';
import { openAccount, signOut } from '@/lib/session';
import type { ModuleId, AppUser } from '@/types';

interface ShellProps {
  user: AppUser;
  children: ReactNode;
}

type NavTarget = '/dashboard' | `/${ModuleId}`;
type NavItem = {
  id: ModuleId | 'dashboard';
  to: NavTarget;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

export default function AppShell({ user, children }: ShellProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountError, setAccountError] = useState('');

  const handleLogout = () => {
    setAccountError('');
    signOut()
      .then(({ error }) => {
        if (error) setAccountError('Não foi possível sair. Tente novamente.');
        else void router.invalidate();
      })
      .catch(() => setAccountError('Não foi possível sair. Tente novamente.'));
  };

  const handleAccount = () => {
    const { error } = openAccount();
    setAccountError(error ? 'Não foi possível abrir a sua conta. Tente novamente.' : '');
  };
  const pathname = useLocation({ select: (l) => l.pathname });
  const activeModule = MODULES.find((m) => pathname === `/${m.id}`);
  const active: ModuleId | 'dashboard' = activeModule?.id ?? 'dashboard';

  const navItems: NavItem[] = [
    { id: 'dashboard', to: '/dashboard', label: 'Início', icon: LayoutDashboard },
    ...MODULES.map((m) => ({
      id: m.id,
      to: `/${m.id}` as const,
      label: m.label,
      icon: ICON_MAP[m.icon] ?? LayoutDashboard,
    })),
  ];

  const sidebar = (
    <div className="flex h-full flex-col bg-navy-950">
      <div className="flex items-center gap-3 px-5 py-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500">
          <Church className="h-5 w-5 text-navy-950" />
        </span>
        <div>
          <p className="text-base font-bold text-white">IBPVR</p>
          <p className="text-[11px] leading-tight text-gold-300">Igreja Batista Primitiva em Vila Rica</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-gold-500 text-navy-950'
                  : 'text-navy-100 hover:bg-navy-900 hover:text-white'
              }`}
            >
              <Icon className={`h-[18px] w-[18px] ${isActive ? 'text-navy-950' : 'text-gold-400'}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-navy-900 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-navy-900 px-3 py-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-950">
            {user.name.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-gold-300">{user.email}</p>
          </div>
          <button
            onClick={handleAccount}
            title="Minha conta"
            aria-label="Minha conta"
            className="rounded-lg p-2 text-navy-200 transition hover:bg-navy-800 hover:text-gold-400"
          >
            <UserCog className="h-4 w-4" />
          </button>
          <button
            onClick={handleLogout}
            title="Sair"
            aria-label="Sair"
            className="rounded-lg p-2 text-navy-200 transition hover:bg-navy-800 hover:text-gold-400"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        {accountError && (
          <p role="alert" className="mt-2 px-1 text-xs text-gold-300">
            {accountError}
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 shadow-2xl">{sidebar}</div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-navy-900 transition hover:bg-slate-100 lg:hidden"
            aria-label="Abrir menu"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="flex min-w-0 flex-1 items-center gap-1 text-sm">
            <Link
              to="/dashboard"
              className="shrink-0 font-medium text-slate-400 transition hover:text-navy-700"
            >
              IBPVR
            </Link>
            {activeModule && (
              <>
                <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                <span className="truncate font-semibold text-navy-900">{activeModule.label}</span>
              </>
            )}
          </div>

          <span className="hidden rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700 sm:inline-block">
            {user.name}
          </span>
        </header>

        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
