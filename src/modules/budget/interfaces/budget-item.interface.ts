import type { z } from 'zod';

import type { budgetItemSchema } from '@/modules/budget/schemas/budget-item.schema';

export type BudgetItem = z.infer<typeof budgetItemSchema>;
