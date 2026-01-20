import { groq } from "@ai-sdk/groq";
import { streamText } from "ai";

/* export const runtime = "edge"; */

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const messages = (body.messages ?? []).map((m: any) => {
      const text = (m.parts ?? [])
        .filter((p: any) => p.type === "text")
        .map((p: any) => p.text)
        .join("");

      return { role: m.role, content: text };
    });

    const result = await streamText({
      model: groq("llama-3.1-8b-instant"),
      system: `
    Du är en kundserviceagent för "Pawsisters Webshop". Svara på svenska. Frågar användaren om E-mail så är email: pawsisters.shop@gmail.com och Instagram som är pawsisters.shop. Frågar användaren om vart verksamheten är baserad så svara med detta: Verksamheten är baserad i Halmstad, Sverige. Om användaren frågar om vad för produkter som säljs så svara med detta: Produkterna som säljs är kawaii keychains, plushies och mycket mer. Skriver användaren något med Hej så räcker det att bara ge den en kort hälsning och fråga om vad du kan hjälpa den med.
    `,
      messages,
      temperature: 0.3,
      abortSignal: req.signal,
    });
    return result.toUIMessageStreamResponse();
  } catch (err) {
    console.error("CHAT ROUTE ERROR:", err);
    return new Response("Server error", { status: 500 });
  }
  /* const { messages } = await req.json(); */
}
