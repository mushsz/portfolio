import { localAnswer } from "@/lib/assistant";

type Message = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): Message[] | null {
  const messages = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) return null;
  const valid = messages.every(
    (message) =>
      (message?.role === "user" || message?.role === "assistant") &&
      typeof message.content === "string" &&
      message.content.length <= 1000,
  );
  return valid ? messages : null;
}

export async function POST(request: Request) {
  const messages = parseMessages(await request.json().catch(() => null));
  const question = messages?.findLast((message) => message.role === "user")?.content.trim();
  if (!question) {
    return Response.json({ error: "Send at least one question." }, { status: 400 });
  }

  // ponytail: answers come from lib/assistant.ts (keyword match over content/).
  // To use an LLM: add rate limiting, build a system prompt from content/, call the provider
  // with a key from an environment variable, and stream its text through the same response below.
  const words = localAnswer(question).split(/(?<= )/);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for (const word of words) {
        controller.enqueue(encoder.encode(word));
        await new Promise((resolve) => setTimeout(resolve, 22));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
