import type { ProgressSummary, ProgressSummaryItem } from '@/modules/progress/interfaces/progress-summary.interface';

export function summaryItems({ categories }: ProgressSummary): ProgressSummaryItem[] {
  return categories.flatMap((category) => category.items);
}
