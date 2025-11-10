export interface Transaction {
  date: string;
  description: string;
  amount: number;
  category: string;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  fill: string;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  net: number;
}
export interface WeeklyTrend {
  month: string;
  income: number;
  expenses: number;
  net: number;
}

export interface FinancialAdvice {
  type: 'warning' | 'success' | 'info';
  category: string;
  message: string;
}

export interface AnalysisResult {
  summary: {
    totalIncome: number;
    totalExpenses: number;
    netSavings: number;
    savingsRate: number;
    largestExpense: { description: string; amount: number };
    transactionCount: number;
  };
  categories: CategorySpending[];
  monthlyTrends: MonthlyTrend[];
  weeklyTrends: WeeklyTrend[];
  topExpenses: Transaction[];
  recurringExpenses: Transaction[];
  advice: FinancialAdvice[];
  insights: string[];
}