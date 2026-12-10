import * as DocumentPicker from 'expo-document-picker';

import { XLSX_MIME } from '@/modules/budget/constants/budget.constants';
import type { BudgetFile } from '@/modules/budget/interfaces/budget-file.interface';

export async function pickBudgetFile(): Promise<BudgetFile | null> {
  const result = await DocumentPicker.getDocumentAsync({ type: XLSX_MIME, copyToCacheDirectory: true });
  if (result.canceled) return null;

  const { uri, name, mimeType } = result.assets[0];
  return { uri, name, mimeType };
}
