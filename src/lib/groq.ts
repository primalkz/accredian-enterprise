/**
 * Thin server-side wrapper over Groq's OpenAI-compatible Chat Completions API.
 * Used to turn a raw enquiry into a short, tailored program recommendation.
 *
 * A single fetch, no SDK dependency. Every failure mode
 * (missing key, network error, bad status, timeout) resolves to null so the
 * caller can fall back gracefully; an enquiry must never fail because the LLM did.
 */
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

export type EnquiryContext = {
  name: string;
  company: string;
  candidates: number;
  courseDomain: string;
  deliveryMode: string;
};

export async function recommendProgram(
  ctx: EnquiryContext,
): Promise<string | null> {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.6,
        max_tokens: 160,
        messages: [
          {
            role: "system",
            content:
              "You are an enterprise learning advisor at Accredian. In 2-3 sentences, " +
              "acknowledge the enquiry and suggest how an Accredian corporate program in " +
              "their chosen domain could fit their team. Be specific and warm, never salesy. " +
              "No greetings, no sign-off, no exclamation marks, no markdown.",
          },
          {
            role: "user",
            content:
              `Contact: ${ctx.name} at ${ctx.company}. ` +
              `Team size: ${ctx.candidates} candidates. ` +
              `Interested in: ${ctx.courseDomain}. ` +
              `Preferred delivery: ${ctx.deliveryMode}.`,
          },
        ],
      }),
    });

    if (!response.ok) return null;
    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return typeof text === "string" && text.trim() ? text.trim() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
