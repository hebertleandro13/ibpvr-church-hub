import PageHeader from '@/modules/shared/PageHeader';

export default function EscolaBiblicaPage() {
  return (
    <div>
      <PageHeader
        title="Escola Bíblica"
        subtitle="Módulo em estruturação — a conexão com o banco de dados será feita em breve."
      />
      <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold-600">Módulo em preparação</p>
        <h2 className="mt-2 text-xl font-bold text-navy-900">Escola Bíblica</h2>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          Este módulo já tem sua estrutura própria de arquivos. O próximo passo é conectar os dados
          e construir as funcionalidades específicas desta tela.
        </p>
      </div>
    </div>
  );
}
