import { useState } from 'react';

import { formatCalendarDate } from '@/lib/format';
import { DateFilterPicker } from '@/modules/progress/components/DateFilterPicker';
import { ChipSelect } from '@/shared/components/ChipSelect';
import type { DateFilterMode } from '@/modules/progress/components/DateFilterPicker.types';

interface DateFilterChipProps {
  from?: string;
  to?: string;
  onChange: (range: { from?: string; to?: string }) => void;
}

function currentMode(from?: string, to?: string): DateFilterMode | undefined {
  if (!from || !to) return undefined;
  return from === to ? 'day' : 'range';
}

export function DateFilterChip({ from, to, onChange }: DateFilterChipProps) {
  const [pickerMode, setPickerMode] = useState<DateFilterMode>();
  const mode = currentMode(from, to);
  const options = [
    { value: 'day', label: mode === 'day' && from ? formatCalendarDate(from) : 'Un día' },
    {
      value: 'range',
      label: mode === 'range' && from && to ? `${formatCalendarDate(from)} – ${formatCalendarDate(to)}` : 'Rango de fechas',
    },
  ];

  const chooseMode = (value?: string) => {
    if (value === 'day' || value === 'range') return setPickerMode(value);
    onChange({ from: undefined, to: undefined });
  };

  const apply = (nextFrom: string, nextTo: string) => {
    setPickerMode(undefined);
    onChange({ from: nextFrom, to: nextTo });
  };

  return (
    <>
      <ChipSelect placeholder="Fecha" clearLabel="Todas las fechas" options={options} value={mode} onChange={chooseMode} />
      {pickerMode && (
        <DateFilterPicker
          mode={pickerMode}
          from={mode === pickerMode ? from : undefined}
          to={mode === pickerMode ? to : undefined}
          onApply={apply}
          onDismiss={() => setPickerMode(undefined)}
        />
      )}
    </>
  );
}
