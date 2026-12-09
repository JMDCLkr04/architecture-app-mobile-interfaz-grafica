export type DateFilterMode = 'day' | 'range';

export interface DateFilterPickerProps {
  mode: DateFilterMode;
  from?: string;
  to?: string;
  onApply: (from: string, to: string) => void;
  onDismiss: () => void;
}
