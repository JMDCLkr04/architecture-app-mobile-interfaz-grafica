import type { z } from 'zod';

import type {
  residentContactSchema,
  residentActivitySchema,
  residentSchema,
} from '@/modules/residents/schemas/resident.schema';

export type Resident = z.infer<typeof residentSchema>;
export type ResidentContact = z.infer<typeof residentContactSchema>;
export type ResidentActivity = z.infer<typeof residentActivitySchema>;

export interface ResidentActivityPage {
  activities: ResidentActivity[];
  page: number;
  totalPages: number;
}
