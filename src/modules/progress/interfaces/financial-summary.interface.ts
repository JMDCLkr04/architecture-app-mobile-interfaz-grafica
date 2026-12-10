import type { z } from 'zod';

import type { financialCategorySchema, financialSummarySchema } from '@/modules/progress/schemas/financial-summary.schema';

export type FinancialCategory = z.infer<typeof financialCategorySchema>;
export type FinancialSummary = z.infer<typeof financialSummarySchema>;
