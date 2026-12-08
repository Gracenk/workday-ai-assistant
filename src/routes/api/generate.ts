import { createFileRoute } from "@tanstack/react-router";
import { streamResponse, GatewayError, PaymentRequiredError, RateLimitError } from "@lovable.dev/ai-gateway";
import { z } from "zod";
import { buildPrompt } from "@/lib/prompts";

const schema = z.object({
  tool: z.enum(["email", "meeting", "research"]),
  input: z.string().trim().min(3).max(60000),
  tone: z.enum(["Formal", "Friendly", "Persuasive"]).optional(),
  recipient: z.string().max(500).optional(),
  focus: z.string().max(1000).optional(),
});

export const Route = createFileRoute("/api/generate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const parsed = schema.safeParse(await request.json().catch(() => null));
        if (!parsed.success) return new Response("Please enter some text to work with.", { status: 400 });
        const { instructions, input } = buildPrompt(parsed.data);
        let stream;
        try {
          stream = await streamResponse({ model: "openai/gpt-6-astra", instructions, input });
        } catch (e) {
          console.error(e);
          if (e instanceof PaymentRequiredError) return new Response("AI credits have run out for this workspace.", { status: 402 });
          if (e instanceof RateLimitError) return new Response("Too many requests right now. Please wait a moment and try again.", { status: 429 });
          return new Response("The AI service couldn't be reached. Please try again.", { status: 502 });
        }
        const enc = new TextEncoder();
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              for await (const ev of stream) {
                if (ev.type === "response.output_text.delta") controller.enqueue(enc.encode(ev.delta));
              }
            } catch (e) {
              console.error(e instanceof GatewayError ? e.code : e);
              controller.enqueue(enc.encode("\n\n[Error: the response was interrupted. Please try again.]"));
            }
            controller.close();
          },
        });
        return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
      },
    },
  },
});
