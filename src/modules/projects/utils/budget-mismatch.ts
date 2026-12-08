import type { ProjectDetail } from '@/modules/projects/interfaces/project-detail.interface';

// Tolerancia de un centavo para diferencias de redondeo.
const MONEY_TOLERANCE = 0.01;

export function budgetDiffersFromContract({ budget, totalBudget }: ProjectDetail): boolean {
  return budget.hasBudget && Math.abs(budget.total - totalBudget) > MONEY_TOLERANCE;
}
