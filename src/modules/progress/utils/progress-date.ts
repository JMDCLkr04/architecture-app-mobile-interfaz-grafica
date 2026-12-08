const pad = (value: number): string => String(value).padStart(2, '0');

// Hora fija para fechas pasadas: evita que el cambio de zona mueva el avance de día.
const PAST_DAY_TIME = 'T12:00:00';

export function toLocalDateString(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function toRecordedAt(recordedDate: string, now: Date): string {
  if (recordedDate === toLocalDateString(now)) return now.toISOString();

  return new Date(`${recordedDate}${PAST_DAY_TIME}`).toISOString();
}

export function startOfLocalDay(date: string): string {
  return new Date(`${date}T00:00:00`).toISOString();
}

export function endOfLocalDay(date: string): string {
  return new Date(`${date}T23:59:59.999`).toISOString();
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}
