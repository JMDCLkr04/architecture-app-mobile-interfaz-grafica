export const formatMoney = (value: number): string =>
  `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatQuantity = (value: number): string =>
  value.toLocaleString('es-EC', { maximumFractionDigits: 2 });

export const formatPercent = (value: number): string => `${formatQuantity(value)} %`;

export const formatDateTime = (iso: string): string => new Date(iso).toLocaleString('es-EC');

