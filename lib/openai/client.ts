import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const analyzeFinancialData = async (pdfText: string) => {
  const systemPrompt = `You are a financial analyst AI. Analyze the provided bank statement and return a JSON object with the following structure:
  
  {
    "summary": {
      "totalIncome": number,
      "totalExpenses": number,
      "netSavings": number,
      "savingsRate": number,
      "largestExpense": { "description": string, "amount": number },
      "transactionCount": number
    },
  
    "categories": [
      { "category": string, "amount": number, "fill": string }
    ],
    "monthlyTrends": [
      { "month": string, "income": number, "expenses": number, "net": number }
    ],
    "weeklyTrends": [
      { "week": string, "income": number, "expenses": number, "net": number }
    ],
    "topExpenses": [
      { "date": string, "description": string, "amount": number, "category": string }
    ],
    "recurringExpenses": [
      { "date": string, "description": string, "amount": number, "category": string }
    ],
    "expenses": [
      { "date": string, "description": string, "amount": number, "category": string }
    ],
    "income": [
      { "date": string, "description": string, "amount": number, "category": string }
    ],
    "advice": [
      { "type": "warning" | "success" | "info", "category": string, "message": string }
    ],
    "insights": [string],
    "dateRange": [string]
  }
  
  Categories should include: Housing, Food & Dining, Transportation, Utilities, Entertainment, Shopping, Healthcare, Savings, Other.
  Provide actionable financial advice based on spending patterns.
  Identify recurring expenses like subscriptions.
  Calculate percentages and trends accurately.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Analyze this bank statement:\n\n${pdfText}` }
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
  });

  return JSON.parse(completion.choices[0].message.content || '{}');
};