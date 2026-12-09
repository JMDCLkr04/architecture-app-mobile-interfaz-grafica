import type { z } from 'zod';

import type { progressFilterOptionsSchema } from '@/modules/progress/schemas/progress-filter-options.schema';

export type ProgressFilterOptions = z.infer<typeof progressFilterOptionsSchema>;
