export interface AppUser {
  name: string;
  email: string;
  role: string;
}

export type ModuleId =
  | 'membros'
  | 'visitantes'
  | 'ministerios'
  | 'departamentos'
  | 'escalas'
  | 'agenda'
  | 'financeiro'
  | 'presenca'
  | 'escola-biblica'
  | 'comunicacao';

export interface NavModule {
  id: ModuleId;
  label: string;
  description: string;
  icon: string;
}
