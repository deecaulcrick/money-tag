// lib/parseCSV.ts
import Papa from "papaparse";
import { Transaction } from "@/types";

export function parseCSVText(csvText: string): Transaction[] {
  const { data } = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true
  });

  return data
    .map((r) => {
      const amountRaw =
        r["Amount"] ?? r["amount"] ?? r["Value"] ?? r["Debit/Credit"] ?? r["Amount_NGN"] ?? r["Amount (NGN)"];
      const amount = amountRaw ? Number(String(amountRaw).replace(/[,\s]/g, "")) : 0;
      return {
        date: r["Date"] ?? r["date"] ?? r["Transaction Date"] ?? "",
        description: r["Description"] ?? r["description"] ?? r["Narration"] ?? "",
        amount: Number.isNaN(amount) ? 0 : amount
      } as Transaction;
    })
    .filter(Boolean);
}
