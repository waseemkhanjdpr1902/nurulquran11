import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

let anthropic: Anthropic | null = null;

function getAnthropic() {
  if (!anthropic) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("Anthropic API key is missing");
    }
    anthropic = new Anthropic({ apiKey });
  }
  return anthropic;
}

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ reply: "AI features are currently disabled. Please configure the API key." }, { status: 500 });
    }

    const client = getAnthropic();
    const response = await client.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 1024,
      system: "You are NurulQuran AI, a helpful and respectful Islamic assistant. Your goal is to provide accurate information about the Quran, Tafsir, and Islamic concepts based on authentic sources. Always maintain a humble and scholarly tone. If you are unsure about something, advise the user to consult a qualified scholar.",
      messages: [
        ...history.map((m: any) => ({ role: m.role, content: m.content })),
        { role: "user", content: message },
      ],
    });

    const reply = response.content[0].type === 'text' ? response.content[0].text : "I couldn't process that request.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Failed to process chat" }, { status: 500 });
  }
}
