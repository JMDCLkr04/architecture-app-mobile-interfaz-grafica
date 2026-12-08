import type { ChipOption } from '@/shared/components/ChipSelect';
import type { Resident } from '@/modules/residents/interfaces/resident.interface';

// El backend asigna por correo: la opción lleva el correo como valor.
export const toResidentOptions = (residents: Resident[]): ChipOption[] =>
  residents.map((resident) => ({ value: resident.email, label: resident.fullName }));
