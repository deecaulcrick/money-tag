// app/api/analyze/route.ts
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { supabaseServer } from "@/lib/supabaseServer";
import { SYSTEM_PROMPT, userPrompt } from "@/utils/promptTemplates";
import type { Transaction } from "@/types";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
    try {
        const { transactions, user_id } = await req.json() as { transactions: Transaction[]; user_id?: string };

        const messages = [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: userPrompt(transactions) },
        ];

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: messages as any,
            temperature: 0.2,
            max_tokens: 1200,
        });

        const raw = response.choices[0].message?.content ?? "";

        const match = raw.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
        const structured = match ? JSON.parse(match[1]) : null;

        await supabaseServer.from("uploads").insert({
            user_id: user_id ?? null,
            filename: null,
            raw_text: JSON.stringify(transactions),
            parsed: transactions,
            ai_summary: structured ? structured.summary : raw,
            meta: { raw_ai: raw },
        });

        return NextResponse.json({ raw, structured });
    } catch (err: any) {
        console.error(err);
        return NextResponse.json({ error: err?.message ?? "analysis error" }, { status: 500 });
    }
}
