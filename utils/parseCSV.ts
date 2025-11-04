
import Papa from "papaparse";
import { Transaction } from "@/types";

export function parseCSVText(csvText: string): Transaction[] {
  const res = Papa.parse<Record<string, string>>(csvText, { header: true, skipEmptyLines: true });
  return res.data
    .map((r) => {
      const amountRaw = r["Amount"] ?? r["amount"] ?? r["Value"] ?? r["Debit"] ?? r["Credit"] ?? "0";
      const amount = Number(String(amountRaw).replace(/[, ]+/g, "")) || 0;
      return {
        date: r["Date"] ?? r["date"] ?? r["Transaction Date"] ?? "",
        description: r["Description"] ?? r["description"] ?? r["Narration"] ?? "",
        amount,
      } as Transaction;
    })
    .filter(Boolean);
}

