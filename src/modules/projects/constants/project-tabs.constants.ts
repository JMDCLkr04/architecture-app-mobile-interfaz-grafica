import type { UserRole } from '@/lib/session';

export type ProjectTabKey = 'budget' | 'progress' | 'summary';

export interface ProjectTab {
  key: ProjectTabKey;
  label: string;
  isAvailable: boolean;
  roles: UserRole[];
}

// Avances y Resumen se muestran deshabilitadas hasta construirlas.
export const PROJECT_TABS: ProjectTab[] = [
  { key: 'budget', label: 'Presupuesto', isAvailable: true, roles: ['architect', 'resident'] },
  { key: 'progress', label: 'Avances', isAvailable: false, roles: ['architect', 'resident'] },
  { key: 'summary', label: 'Resumen', isAvailable: false, roles: ['architect'] },
];
