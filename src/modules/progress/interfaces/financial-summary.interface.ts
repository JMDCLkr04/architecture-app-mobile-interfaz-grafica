import type { z } from 'zod';

import type {
  executionPointSchema,
  financialCategorySchema,
  financialSummarySchema,
  overBudgetItemSchema,
} from '@/modules/progress/schemas/financial-summary.schema';

export type FinancialCategory = z.infer<typeof financialCategorySchema>;
export type OverBudgetItem = z.infer<typeof overBudgetItemSchema>;
export type ExecutionPoint = z.infer<typeof executionPointSchema>;
export type FinancialSummary = z.infer<typeof financialSummarySchema>;
