export const runtime = "nodejs";


import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import { PDFParse } from "pdf-parse";
import { parseCSVText } from "@/utils/parseCSV";
import { parsePDFText } from "@/utils/parsePDFText";
import type { Transaction } from "@/types";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;
        const user_id = formData.get("user_id") as string | null;

        if (!file) {
            return NextResponse.json(
                { error: "No file provided" },
                { status: 400 }
            );
        }

        const arrayBuffer = await file.arrayBuffer();
        const uint8 = new Uint8Array(arrayBuffer);
        const filename = `${Date.now()}-${file.name}`;

        // ✅ Upload to Supabase Storage correctly
        const { data: uploadData, error: uploadErr } = await supabaseServer.storage
            .from("uploads")
            .upload(`${user_id ?? "anon"}/${filename}`, uint8, {
                contentType: file.type,
            });

        if (uploadErr) {
            console.error("Supabase upload error:", uploadErr);
            return NextResponse.json(
                { error: uploadErr.message },
                { status: 500 }
            );
        }

        let parsed: Transaction[] = [];

        /** ✅ CSV Handling **/
        if (file.type === "text/csv" || file.name.toLowerCase().endsWith(".csv")) {
            const csvText = new TextDecoder().decode(uint8);
            parsed = parseCSVText(csvText);

            await supabaseServer.from("uploads").insert({
                user_id,
                filename,
                storage_path: uploadData?.path,
                raw_text: csvText,
                parsed,
            });
        }

        /** ✅ PDF Handling (new pdf-parse syntax) **/
        else if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
            const parser = new PDFParse({ data: uint8 });

            const result = await parser.getText();
            await parser.destroy();

            const pdfText = result?.text ?? "";
            parsed = parsePDFText(pdfText);

            await supabaseServer.from("uploads").insert({
                user_id,
                filename,
                storage_path: uploadData?.path,
                raw_text: pdfText,
                parsed,
            });
        } else {
            return NextResponse.json(
                { error: "Unsupported file type" },
                { status: 400 }
            );
        }

        return NextResponse.json({ parsed });
    } catch (err: any) {
        console.error("Upload API Error:", err);
        return NextResponse.json(
            { error: err.message ?? "Server error" },
            { status: 500 }
        );
    }
}
