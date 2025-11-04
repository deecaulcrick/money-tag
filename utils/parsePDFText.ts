// lib/parsePDFText.ts
import { Transaction } from "@/types";

export function parsePDFText(rawText: string): Transaction[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const transactions: Transaction[] = [];
  const regexes = [
    /(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\s+(.+?)\s+(-?\d{1,3}(?:[,\d{3}]*)(?:\.\d+)?)/,
    /(\d{4}-\d{2}-\d{2})\s+(.+?)\s+(-?\d[\d,\.]*)/,
    /(\d{2}\/\d{2}\/\d{4})\s+(.+?)\s+(CR|DR)?\s*(-?\d{1,3}(?:[,\d{3}]*)(?:\.\d+)?)/i
  ];

  for (const line of lines) {
    for (const rx of regexes) {
      const m = line.match(rx);
      if (m) {
        // amount can be at different capture positions
        const date = m[1];
        const description = m[2].replace(/\s{2,}/g, " ").trim();
        // find last numeric group
        const amountStr = m[m.length - 1];
        const amount = Number(String(amountStr).replace(/,/g, "") || 0);
        transactions.push({ date, description, amount, raw: line });
        break;
      }
    }
  }
  return transactions;
}
