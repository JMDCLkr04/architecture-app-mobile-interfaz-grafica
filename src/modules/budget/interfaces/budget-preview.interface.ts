import type { z } from 'zod';

import type { budgetPreviewSchema } from '@/modules/budget/schemas/budget-preview.schema';

export type BudgetPreview = z.infer<typeof budgetPreviewSchema>;
