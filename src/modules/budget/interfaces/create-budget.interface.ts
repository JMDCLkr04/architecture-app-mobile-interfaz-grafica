interface CreateBudgetItem {
  code?: string;
  description: string;
  unit: string;
  quantity: number;
  unitPrice: number;
}

interface CreateBudgetCategory {
  name: string;
  items: CreateBudgetItem[];
}

export interface CreateBudgetPayload {
  categories: CreateBudgetCategory[];
}
