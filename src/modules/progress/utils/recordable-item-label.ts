import type { RecordableItem } from '@/modules/progress/interfaces/recordable-item.interface';

// Texto con el que se reconoce el avance mientras espera envío en la cola.
export function toItemLabel(items: RecordableItem[], budgetItemId: string): string {
  const item = items.find(({ id }) => id === budgetItemId);
  if (!item) return '';
  return item.code ? `${item.code} · ${item.description}` : item.description;
}
