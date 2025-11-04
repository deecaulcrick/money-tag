// lib/parsePDFText.ts
import { Transaction } from "@/types";

export function parsePDFText(rawText: string): Transaction[] {
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const txs: Transaction[] = [];
  const regexes = [
    /(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\s+(.+?)\s+(-?\d{1,3}(?:[,\d{3}]*)(?:\.\d+)?)/,
    /(\d{4}-\d{2}-\d{2})\s+(.+?)\s+(-?\d[\d,\.]*)/,
  ];
  for (const line of lines) {
    for (const rx of regexes) {
      const m = line.match(rx);
      if (m) {
        const date = m[1];
        const desc = m[2].replace(/\s{2,}/g, " ").trim();
        const amount = Number(String(m[m.length - 1]).replace(/,/g, "")) || 0;
        txs.push({ date, description: desc, amount, raw: line });
        break;
      }
    }
  }
  return txs;
}
