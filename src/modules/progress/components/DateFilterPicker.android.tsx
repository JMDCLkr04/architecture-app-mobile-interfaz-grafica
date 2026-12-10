import { DatePickerDialog, DateRangePickerDialog, Host } from '@expo/ui/jetpack-compose';

import type { DateFilterPickerProps } from '@/modules/progress/components/DateFilterPicker.types';

// Los diálogos de Material trabajan con días en UTC: AAAA-MM-DD se convierte sin pasar por la zona del teléfono.
const toUtcDay = (date?: string) => (date ? `${date}T00:00:00.000Z` : null);
const toCalendarDate = (date: Date) => date.toISOString().slice(0, 10);

export function DateFilterPicker({ mode, from, to, onApply, onDismiss }: DateFilterPickerProps) {
  const selectableDates = { end: new Date() };

  return (
    <Host matchContents>
      {mode === 'day' ? (
        <DatePickerDialog
          initialDate={toUtcDay(from)}
          selectableDates={selectableDates}
          confirmButtonLabel="Aplicar"
          dismissButtonLabel="Cancelar"
          onDateSelected={(date) => onApply(toCalendarDate(date), toCalendarDate(date))}
          onDismissRequest={onDismiss}
        />
      ) : (
        <DateRangePickerDialog
          initialStartDate={toUtcDay(from)}
          initialEndDate={toUtcDay(to)}
          selectableDates={selectableDates}
          confirmButtonLabel="Aplicar"
          dismissButtonLabel="Cancelar"
          onDateRangeSelected={({ start, end }) => {
            if (start && end) onApply(toCalendarDate(start), toCalendarDate(end));
          }}
          onDismissRequest={onDismiss}
        />
      )}
    </Host>
  );
}
