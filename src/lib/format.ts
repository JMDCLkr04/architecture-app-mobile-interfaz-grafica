export const formatMoney = (value: number): string =>
  `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatQuantity = (value: number): string =>
  value.toLocaleString('es-EC', { maximumFractionDigits: 2 });

export const formatPercent = (value: number): string => `${formatQuantity(value)} %`;

export const formatDateTime = (iso: string): string => new Date(iso).toLocaleString('es-EC');

// Recibe una fecha de calendario AAAA-MM-DD y la muestra sin pasar por Date para no desplazarla de zona.
export const formatCalendarDate = (calendarDate: string): string => {
  const [year, month, day] = calendarDate.split('-');
  return `${day}/${month}/${year}`;
};

// Rubro del presupuesto con su código, si lo tiene: "1.02 · Excavación".
export const formatItemLabel = ({ code, description }: { code: string | null; description: string }): string =>
  code ? `${code} · ${description}` : description;
