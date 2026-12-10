import { ApiError } from '@/lib/api/error';

// 401: la sesión venció; el avance espera a que la misma cuenta vuelva a entrar.
const RETRY_LATER_STATUSES = new Set([401, 408, 429]);
const FIRST_SERVER_ERROR_STATUS = 500;

// Un fallo temporal deja el avance en la cola; cualquier otro rechazo del servidor es definitivo.
export function isTemporarySendFailure(error: unknown): boolean {
  // Sin status no hubo respuesta del servidor: no hay red o se agotó el tiempo.
  if (!(error instanceof ApiError) || error.status === undefined) return true;
  return error.status >= FIRST_SERVER_ERROR_STATUS || RETRY_LATER_STATUSES.has(error.status);
}
