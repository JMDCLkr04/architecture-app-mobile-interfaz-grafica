import type { LocationResult } from '@/lib/location';

export const FULL_PROGRESS_PERCENT = 100;

export const LOCATION_NOTICES: Record<LocationResult['status'], string | undefined> = {
  captured: undefined,
  denied: 'Se guardó sin ubicación porque no se concedió el permiso.',
  unavailable: 'Se guardó sin ubicación porque no se pudo obtener.',
};
