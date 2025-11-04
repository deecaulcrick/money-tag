// types/index.ts
export type Transaction = {
  date: string;
  description: string;
  amount: number;
  raw?: string;
};

export type CategoryTotal = {
  category: string;
  total: number;
  percent_of_expenses?: number;
  low_confidence?: boolean;
};

export type Analysis = {
  total_income: number;
  total_expenses: number;
  category_totals: CategoryTotal[];
  top_transactions: Transaction[];
  "30_day_plan": string[];
  quick_tips: string[];
  confidence_notes?: string;
};

export type StructuredAI = {
  summary: string;
  analysis: Analysis;
};
