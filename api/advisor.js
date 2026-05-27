export const config = { runtime: "edge" };

export default async function handler(req) {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const { destination, needs, tags, summary, messages } = await req.json();
  const needLabels = needs?.length ? needs.join(", ") : "general accessibility";

  const system = `You are Wayfarer's accessibility travel advisor. The user is planning a trip to ${destination} and has these accessibility needs: ${needLabels}. Known accessibility features at this destination: ${tags?.join(", ")}. Overview: ${summary}. Give specific, practical, compassionate advice. Name actual areas, transport lines, and tips. Keep responses under 200 words. Plain text only, no markdown.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system,
      messages,
    }),
  });

  const data = await response.json();
  const reply = data.content?.find(b => b.type === "text")?.text ?? "Sorry, something went wrong.";
  return new Response(JSON.stringify({ reply }), { headers: { "Content-Type": "application/json" } });
}
