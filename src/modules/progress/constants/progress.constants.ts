import type { LocationResult } from '@/lib/location';

export const FULL_PROGRESS_PERCENT = 100;

type MissingLocationStatus = Exclude<LocationResult['status'], 'captured'>;

export const LOCATION_REQUIRED_MESSAGES: Record<MissingLocationStatus, string> = {
  denied: 'Para registrar el avance debes permitir el acceso a la ubicación.',
  unavailable: 'No se pudo obtener la ubicación. Activa el GPS e intenta de nuevo.',
};

export const NO_SESSION_MESSAGE = 'Tu sesión terminó. Inicia sesión de nuevo para registrar el avance.';
