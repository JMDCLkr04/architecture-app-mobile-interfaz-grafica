import type { z } from 'zod';

import type {
  availableResidentSchema,
  residentActivitySchema,
  residentSchema,
} from '@/modules/residents/schemas/resident.schema';

export type Resident = z.infer<typeof residentSchema>;
export type AvailableResident = z.infer<typeof availableResidentSchema>;
export type ResidentActivity = z.infer<typeof residentActivitySchema>;

export interface ResidentActivityPage {
  activities: ResidentActivity[];
  page: number;
  totalPages: number;
}
