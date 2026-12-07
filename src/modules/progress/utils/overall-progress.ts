import { FULL_PROGRESS_PERCENT } from '@/modules/progress/constants/progress.constants';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

// Promedio simple por rubro: el residente no recibe precios para ponderar.
// Un rubro excedido cuenta como 100 % para no inflar el total de la obra.
export function overallProgressPercent({ items }: ProgressSummary): number {
  if (items.length === 0) return 0;

  const sum = items.reduce(
    (total, item) => total + Math.min(item.progressPercent, FULL_PROGRESS_PERCENT),
    0,
  );
  return Math.round(sum / items.length);
}
