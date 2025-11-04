// app/api/analyze/route.ts
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { SYSTEM_PROMPT, userPrompt } from "@/utils/promptTemplates";
import { supabaseServer } from "@/lib/supabaseServer";
import { StructuredAI, Transaction } from "@/types";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

type Body = {
  transactions: Transaction[];
  user_id?: string | null;
  upload_id?: string | null;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Body;
    const transactions = body.transactions || [];

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt(transactions) }
    ];

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages as any,
      temperature: 0.2,
      max_tokens: 1200
    });

    const raw = response.choices[0].message?.content ?? "";

    // Extract JSON between triple backticks if present
    const match = raw.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    let structured: StructuredAI | null = null;
    if (match) {
      try {
        structured = JSON.parse(match[1]) as StructuredAI;
      } catch (e) {
        console.error("JSON parse error:", e);
      }
    }

    // persist to uploads table (create new row)
    await supabaseServer.from("uploads").insert({
      user_id: body.user_id ?? null,
      filename: null,
      raw_text: JSON.stringify(transactions),
      parsed: transactions,
      ai_summary: structured ? structured.summary : raw,
      meta: { raw_ai: raw }
    });

    return NextResponse.json({ raw, structured });
  } catch (err: unknown) {
    console.error(err);
    const message = err instanceof Error ? err.message : String(err ?? "unknown");
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
