export interface AppUser {
  /** The authenticated user's id, the same id as the profile. */
  id: string;
  name: string;
  email: string;
  /** The profile's system role, as stored. */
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
