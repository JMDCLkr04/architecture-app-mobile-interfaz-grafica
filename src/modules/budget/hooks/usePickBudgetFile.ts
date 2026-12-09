import * as DocumentPicker from 'expo-document-picker';
import { useCallback } from 'react';

import { XLSX_MIME } from '../constants/budget.constants';
import type { BudgetFile } from '../interfaces/budget-file.interface';

export const usePickBudgetFile = () =>
  useCallback(async (): Promise<BudgetFile | null> => {
    const result = await DocumentPicker.getDocumentAsync({ type: XLSX_MIME, copyToCacheDirectory: true });
    if (result.canceled) return null;
    const { uri, name, mimeType } = result.assets[0];
    return { uri, name, mimeType };
  }, []);
