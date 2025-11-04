// app/api/upload/route.ts
import { NextResponse } from "next/server";
import {PDFParse} from "pdf-parse";
import { parseCSVText } from "@/utils/parseCSV";
import { parsePDFText } from "@/utils/parsePDFText";
import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const userId = form.get("user_id") as string | null;

    if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

    const name = file.name ?? "upload";
    const buffer = Buffer.from(await file.arrayBuffer());

    if (name.toLowerCase().endsWith(".csv") || file.type === "text/csv") {
      const csvText = buffer.toString("utf-8");
      const parsed = parseCSVText(csvText);

      await supabaseServer.from("uploads").insert({
        user_id: userId ?? null,
        filename: name,
        raw_text: csvText,
        parsed
      });

      return NextResponse.json({ parsed });
    }

    if (name.toLowerCase().endsWith(".pdf") || file.type === "application/pdf") {
      const pdf =  new PDFParse(buffer);
      const parsed = await pdf.getText();

      await supabaseServer.from("uploads").insert({
        user_id: userId ?? null,
        filename: name,
        raw_text: await pdf.getText(),
        parsed
      });

      return NextResponse.json({ parsed });
    }

    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  } catch (err: unknown) {
    console.error(err);
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message ?? "unknown" }, { status: 500 });
  }
}
