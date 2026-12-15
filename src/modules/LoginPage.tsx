import { useState } from 'react';
import { Church, Lock, Mail } from 'lucide-react';
import type { FormEvent } from 'react';
import type { AppUser } from '@/types';

interface LoginPageProps {
  onLogin: (user: AppUser) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Informe o e-mail e a senha para entrar.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Digite um e-mail válido.');
      return;
    }
    setError('');
    const displayName = email
      .trim()
      .split('@')[0]!
      .split(/[._-]+/)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
    onLogin({ name: displayName || 'Usuário', email: email.trim(), role: 'Usuário' });
  };

  return (
    <div className="flex min-h-screen bg-navy-950">
      <div className="relative hidden flex-1 overflow-hidden lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="relative z-10 flex items-center gap-3 p-10">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500">
            <Church className="h-6 w-6 text-navy-950" />
          </span>
          <div>
            <p className="text-lg font-bold text-white">IBPVR</p>
            <p className="text-xs text-gold-300">Igreja Batista Primitiva em Vila Rica</p>
          </div>
        </div>
        <div className="relative z-10 p-10">
          <h2 className="max-w-md text-3xl font-bold leading-tight text-white">
            A gestão da sua igreja, organizada em um só lugar.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-navy-200">
            Membros, ministérios, escalas, finanças e muito mais — tudo em uma plataforma moderna,
            segura e pensada para a rotina da igreja local.
          </p>
        </div>
        <p className="relative z-10 p-10 text-xs text-navy-300">© 2026 IBPVR. Todos os direitos reservados.</p>
      </div>

      <div className="flex w-full items-center justify-center bg-slate-50 px-6 py-12 lg:w-[480px] lg:px-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900">
              <Church className="h-6 w-6 text-gold-400" />
            </span>
            <div>
              <p className="text-lg font-bold text-navy-900">IBPVR</p>
              <p className="text-xs text-slate-500">Igreja Batista Primitiva em Vila Rica</p>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-navy-900">Bem-vindo de volta</h1>
          <p className="mt-1 text-sm text-slate-500">Entre com sua conta para acessar o painel.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-900">
                E-mail
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@ibpvr.org.br"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-navy-900">
                Senha
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Sua senha"
                  className="input-field pl-10"
                />
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
            )}

            <button type="submit" className="btn-gold w-full py-3">
              Entrar
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Acesso disponível para administradores, pastores, líderes e membros — cada perfil com
            suas permissões específicas.
          </p>
        </div>
      </div>
    </div>
  );
}
